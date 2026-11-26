package com.talk.saheli;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.speech.RecognizerIntent;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.ValueCallback;
import java.util.ArrayList;
import org.json.JSONArray;
import org.json.JSONObject;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import java.util.Locale;

public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ready = false;
    private ValueCallback<Uri[]> filePicker;
    private static final int LISTEN = 1, PICK = 2;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        tts = new TextToSpeech(this, status -> {
            ready = (status == TextToSpeech.SUCCESS);
            if (!ready) return;
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) {}
                @Override public void onDone(String id) { js("spoken()"); }
                @Override public void onError(String id) {}
            });
        });
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setMediaPlaybackRequiresUserGesture(false);
        web.setWebChromeClient(new WebChromeClient() {
            // lets the page pick a recorded voice file
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePicker != null) filePicker.onReceiveValue(null);
                filePicker = callback;
                try {
                    Intent pick = params.createIntent();
                    if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE)
                        pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    startActivityForResult(pick, PICK);
                } catch (ActivityNotFoundException e) {
                    filePicker = null;
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "AndroidVoice");
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
    }

    private void js(String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == PICK && filePicker != null) {
            Uri[] files = WebChromeClient.FileChooserParams.parseResult(result, data);
            if (result == RESULT_OK && data != null && data.getClipData() != null) {
                files = new Uri[data.getClipData().getItemCount()];
                for (int i = 0; i < files.length; i++) files[i] = data.getClipData().getItemAt(i).getUri();
            }
            filePicker.onReceiveValue(files);
            filePicker = null;
        } else if (request == LISTEN) {
            ArrayList<String> found = (result == RESULT_OK && data != null)
                    ? data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS) : null;
            String text = (found == null || found.isEmpty()) ? "" : found.get(0);
            js("heard(" + JSONObject.quote(text) + ")");
        }
    }

    class Bridge {
        private String voiceName = "";
        private float pitch = 1.05f, rate = 0.95f;

        @JavascriptInterface
        public void listen(String language) {
            runOnUiThread(() -> {
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, language);
                i.putExtra("android.speech.extra.PREFER_OFFLINE", true);
                i.putExtra(RecognizerIntent.EXTRA_PROMPT, "Bolo...");
                try {
                    startActivityForResult(i, LISTEN);
                } catch (ActivityNotFoundException e) {
                    js("noMic()");
                }
            });
        }

        // Voices installed on this phone (Hindi, Urdu, Indian/Pakistani English)
        @JavascriptInterface
        public String voices() {
            JSONArray list = new JSONArray();
            try {
                for (Voice v : tts.getVoices()) {
                    String tag = v.getLocale().toString();
                    if (tag.startsWith("hi") || tag.startsWith("ur") || tag.equals("en_IN") || tag.equals("en_PK"))
                        list.put(v.getName());
                }
            } catch (Exception e) {
                // speech engine not ready yet
            }
            return list.toString();
        }

        @JavascriptInterface
        public void settings(String name, float newPitch, float newRate) {
            voiceName = name;
            pitch = newPitch;
            rate = newRate;
        }

        // Hindi voice reads Hindi script well; otherwise read Roman text in English (India)
        @JavascriptInterface
        public void speak(String roman, String hindi) {
            if (!ready) return;
            String text = roman;
            Voice chosen = null;
            try {
                for (Voice v : tts.getVoices()) if (v.getName().equals(voiceName)) chosen = v;
            } catch (Exception e) {
                // keep the default voice
            }
            Locale hi = new Locale("hi", "IN");
            if (chosen != null) {
                tts.setVoice(chosen);
                if (chosen.getLocale().getLanguage().equals("hi") && hindi.length() > 0) text = hindi;
            } else if (hindi.length() > 0 && tts.isLanguageAvailable(hi) >= TextToSpeech.LANG_AVAILABLE) {
                tts.setLanguage(hi);
                text = hindi;
            } else {
                tts.setLanguage(new Locale("en", "IN"));
            }
            tts.setPitch(pitch);
            tts.setSpeechRate(rate);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "reply");
        }

        @JavascriptInterface
        public void stop() {
            if (ready) tts.stop();
        }
    }

    @Override
    protected void onPause() {
        if (tts != null) tts.stop();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
