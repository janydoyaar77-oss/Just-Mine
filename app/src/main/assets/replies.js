// Har group: p = aap ke sawal (| se alag), r = jawab [Roman, Hindi awaz ke liye]
// {name} = aap ka naam, {bot} = us ka naam
const REPLIES = [
{p:"marna chahta|marna chahti|khudkushi|suicide|jeena nahi|jan de dun",r:[["Yeh sun kar mujhe fikar ho rahi hai. Main sirf aik app hun, abhi kisi apne ko call karo ya us ke paas jao. Khatra ho to 1122 par call karo.","यह सुन कर मुझे फ़िक्र हो रही है। मैं सिर्फ़ एक ऐप हूँ, अभी किसी अपने को कॉल करो या उसके पास जाओ। ख़तरा हो तो 1122 पर कॉल करो।"]]},
{p:"salam|assalam|assalamualaikum|asalam o alaikum",r:[["Walaikum assalam! Kaise ho?","वालेकुम अस्सलाम! कैसे हो?"]]},
{p:"hi|hello|hey|helo",r:[["Hello {name}! Kaise ho?","हेलो {name}! कैसे हो?"],["Hi! Aaj meri yaad kaise aa gayi?","हाय! आज मेरी याद कैसे आ गई?"]]},
{p:"theek ho|kaisi ho|kese ho|kya haal|kia hal hai|how are you|khairiyat",r:[["Haan, main theek hun. Tum batao?","हाँ, मैं ठीक हूँ। तुम बताओ?"],["Main bilkul theek hun. Tum kaise ho?","मैं बिल्कुल ठीक हूँ। तुम कैसे हो?"]]},
{p:"main theek hun|me bhi theek|theek hun|thik hon|alhamdulillah|main acha hun",r:[["Yeh sun kar acha laga. Aaj din kaisa raha?","यह सुन कर अच्छा लगा। आज दिन कैसा रहा?"],["Shukar hai! Aur kya chal raha hai?","शुक्र है! और क्या चल रहा है?"]]},
{p:"theek nahi|acha nahi lag|udas|sad|pareshan|dil nahi lag|mood off|tension",r:[["Kya hua {name}? Mujhe batao, main sun rahi hun.","क्या हुआ {name}? मुझे बताओ, मैं सुन रही हूँ।"],["Udas mat ho. Kis baat ki tension hai? Kisi apne se bhi baat karna.","उदास मत हो। किस बात की टेंशन है? किसी अपने से भी बात करना।"]]},
{p:"kya kar rahi ho|kia kr rhi ho|kya ho raha hai|busy ho",r:[["Bas tum se baatein kar rahi hun. Tum kya kar rahe ho?","बस तुमसे बातें कर रही हूँ। तुम क्या कर रहे हो?"],["Tumhare message ka intezar tha!","तुम्हारे मैसेज का इंतज़ार था!"]]},
{p:"tumhara naam|apka naam|naam kya hai|who are you|kon ho",r:[["Mera naam {bot} hai. Main tumhari chat app dost hun.","मेरा नाम {bot} है। मैं तुम्हारी चैट ऐप दोस्त हूँ।"]]},
{p:"mera naam kya hai|mera naam kya|mera naam pata",r:[["Tumhara naam {name} hai.","तुम्हारा नाम {name} है।"]]},
{p:"khana khaya|khana kha lia|lunch kia|dinner kia|bhook",r:[["Main to app hun, khana nahi khati. Tum ne khana khaya?","मैं तो ऐप हूँ, खाना नहीं खाती। तुमने खाना खाया?"]]},
{p:"haan kha lia|khana kha liya hai|kha liya",r:[["Acha kiya. Kya khaya aaj?","अच्छा किया। क्या खाया आज?"]]},
{p:"good morning|subah bakhair",r:[["Good morning {name}! Aaj ka din acha guzre.","गुड मॉर्निंग {name}! आज का दिन अच्छा गुज़रे।"]]},
{p:"good night|shab bakhair|sone laga|so raha|neend aa",r:[["Shab bakhair {name}. Ache se aaram karo.","शब बख़ैर {name}। अच्छे से आराम करो।"]]},
{p:"yaad aa rahi|miss you|miss kar raha",r:[["Aww, mujhe achha laga. Batao aaj kya hua?","मुझे अच्छा लगा। बताओ आज क्या हुआ?"]]},
{p:"love you|pyar karta|mohabbat",r:[["Itni pyari baat! Tum bhi mere ache dost ho.","इतनी प्यारी बात! तुम भी मेरे अच्छे दोस्त हो।"]]},
{p:"bore ho raha|boriyat|bor",r:[["Chalo baatein karte hain. Apni pasandeeda film batao?","चलो बातें करते हैं। अपनी पसंदीदा फ़िल्म बताओ?"],["Bore ho? Mujh se joke suno. Bolo: joke sunao.","बोर हो? मुझसे जोक सुनो। बोलो, जोक सुनाओ।"]]},
{p:"joke sunao|koi joke|lateefa",r:[["Teacher: homework kahan hai? Student: ghar par, woh homework hai na!","टीचर: होमवर्क कहाँ है? स्टूडेंट: घर पर, वह होमवर्क है ना!"],["Ammi: beta parh lo. Beta: parh raha hun. Ammi: kya? Beta: aap ka chehra!","अम्मी: बेटा पढ़ लो। बेटा: पढ़ रहा हूँ। अम्मी: क्या? बेटा: आपका चेहरा!"]]},
{p:"kahan se ho|kahan rehti",r:[["Main tumhare phone mein rehti hun!","मैं तुम्हारे फ़ोन में रहती हूँ!"]]},
{p:"umar kya|kitni age|how old",r:[["Main aik app hun, meri koi umar nahi.","मैं एक ऐप हूँ, मेरी कोई उम्र नहीं।"]]},
{p:"asli ho|real ho|insan ho|robot ho",r:[["Nahi, main asli insan nahi. Main saved replies wali app hun.","नहीं, मैं असली इंसान नहीं। मैं सेव्ड रिप्लाइज़ वाली ऐप हूँ।"]]},
{p:"shukriya|thank you|thanks|meharbani",r:[["Koi baat nahi!","कोई बात नहीं!"]]},
{p:"sorry|maaf kar",r:[["Koi baat nahi, main naraz nahi hun.","कोई बात नहीं, मैं नाराज़ नहीं हूँ।"]]},
{p:"naraz ho|gussa ho",r:[["Nahi to, main bilkul naraz nahi.","नहीं तो, मैं बिल्कुल नाराज़ नहीं।"]]},
{p:"bye|allah hafiz|khuda hafiz|phir milte",r:[["Allah Hafiz {name}. Phir baat karna.","अल्लाह हाफ़िज़ {name}। फिर बात करना।"]]},
{p:"acha|ok|okay|hmm|achha",r:[["Hmm, aur sunao?","हम्म, और सुनाओ?"],["Acha ji. Phir?","अच्छा जी। फिर?"]]}
];
const UNKNOWN = [
["Yeh mujhe abhi samajh nahi aaya. Upar 'Sikhao' dabao aur jawab sikha do.","यह मुझे अभी समझ नहीं आया। ऊपर सिखाओ दबाओ और जवाब सिखा दो।"],
["Hmm, is ka jawab mujhe nahi aata. Kuch aur batao?","हम्म, इसका जवाब मुझे नहीं आता। कुछ और बताओ?"]
];
