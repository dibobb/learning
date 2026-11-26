const fs = require("fs");
const { type } = require("os");
const callback = require("./callback");
const passkey = require("./state.js");
const { start } = require("repl");
const { count, log } = require("console");
const { url } = require("inspector");
const { text } = require("stream/consumers");
// const userState = {}

const anime = [
            {  
                name: "episode 1",
                type: "video",
                media: "BAACAgIAAxkBAAIMLGq71Vi0kfm4py5tIQpTFM0u3IzhAAJWYgAC_soQSvoM2cNNHixDPQQ",
                caption: "Episode-1"
            }, {  
                name: "episode 2",
                type: "video",
                media: "BAACAgIAAxkBAAIMOGq72HOEemgEiCtzmV_L8w2f8BCPAAK2bwACrtVxS11TONrZ91VlPQQ",
                caption: "Episode-2"

            }, {  
                name: "episode 3",
                type: "video",
                media: "BAACAgIAAxkBAAIMOWq72HMS5LLx6h3A8PCmNnT-9OGjAALhagACdxDZS6JY5y0rCs-XPQQ",
                caption: "Episode-3"

            }, {  
                name: "episode 4",
                type: "video",
                media: "BAACAgIAAxkBAAIMOmq72HM6OepJCOx4ocpHT7VqwBPeAAJXZgACT1ZxSEO1cl6g2CR-PQQ",
                caption: "Episode-4"

            }, {  
                name: "episode 5",
                type: "video",
                media: "BAACAgIAAxkBAAIMO2q72HNzdt_1oFO8rhdaJOqpmUHkAALDdgACeh_RSIkz8h04dnSePQQ",
                caption: "Episode-5"

            }, {  
                name: "episode 6",
                type: "video",
                media: "BAACAgIAAxkBAAIMPGq72HMRHil1tl4PCbpWMHRQefENAAIhiwACX7jgSVTcxCpBFD9dPQQ",
                caption: "Episode-6"

            }, {  
                name: "episode 7",
                type: "video",
                media: "BAACAgIAAxkBAAIMPGq72HMRHil1tl4PCbpWMHRQefENAAIhiwACX7jgSVTcxCpBFD9dPQQ",
                caption: "Episode-7"

            }, {  
                name: "episode 8",
                type: "video",
                media: "BAACAgIAAxkBAAIMPWq72HNzoKz3wXUePQiszn3s2hu8AAJKhgACX7joSa3xo-yUNViVPQQ",
                caption: "Episode-8"

            }, {  
                name: "episode 9",
                type: "video",
                media: "BAACAgIAAxkBAAIMPmq72HNGNjCOt4tXlrcNHiyXWHREAAKRhgACX7joSURb1v-X0erzPQQ",
                caption: "Episode-9"

            }, {  
                name: "episode 10",
                type: "video",
                media: "BAACAgIAAxkBAAIMP2q72HMYkrP3bp3phyt4xmEzvTRoAAI0iQACX7joSTCp4RiuQi0UPQQ",
                caption: "Episode-10"

            }, {  
                name: "episode 11",
                type: "video",
                media: "BAACAgIAAxkBAAIMQGq72HN35vZ4gpLYw75rC6ZpzTm0AAIJhwACAar4SXbtyhfdKjFhPQQ",
                caption: "Episode-11"

            }, {  
                name: "episode 12",
                type: "video",
                media: "BAACAgIAAxkBAAIMQWq72HOYLk3wQOfbHjT0B3zl08tYAAKSjQACAar4SepCAjJQbNpOPQQ",
                caption: "Episode-12"

            },
]

const filteredanime = anime.map(({name, ...anime}) => anime);

const filter1 = filteredanime.slice(0, 10)
const filter2 = filteredanime.slice(10);
const requests = new Map()

function rateLimit (userId){
    const now = Date.now()
    const data = requests.get(userId)


    if(!data || now - data.start >= 60_000){
        requests.set(userId, {
            start: now,
            count: 1,
            blocked: 0
        })

        return true;
    }


    if(data.count >= 10){
        data.blocked = now + 15_000
        data.count = 0
        data.start = now
        return false;
    }

    if(now < data.blocked){
        return false;
    }

        data.count++
        return true    
}



// const keyboard = {
//     inline_keyboard:[
//         [
//             {
//                 url: "https://youtube.com",
//                 text: "Open"
//             }
//         ]
//     ]
// }
async function messages (bot){
bot.on("message", async (msg) => {

    const chatID = msg.chat.id;
    const text = msg.text?.trim();
    const firstname = msg.from.first_name; 
    const username = msg.from.username
    const userID = msg.from.id
  
    console.log("Kelgan text:", text);

    // await bot.sendMessage(chatID, "Open", {
    //     reply_markup: keyboard
    // })

    if(username !== "Motiondibob"){

        if(!rateLimit(userID)){
           await  bot.sendMessage(chatID, "Too many attempts, try again later.")
           return bot.sendMessage(chatID, "Now you can send requests after 15seconds.")
        }
    }



  if (passkey[chatID]) {

    if (text === "12312318") {

        delete passkey[chatID];

        await bot.sendMessage(
            chatID,
            "Access granted ✅"
        );

        // CRINGE CONTENT
      // 1-albom: 10 ta photo
await bot.sendMediaGroup(chatID, [
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIzWqI5duRuwfYMbcVoU0Yj1loc5grAAKHImsbwuNJSCVhbXvx6r6QAQADAgADeAADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIzmqI5dvzWFVa2zphJvnytJe8nlJvAAKNImsbwuNJSN9FRHA59fJiAQADAgADeAADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIz2qI5dsUfmc33m4NGitm3hdSJzLnAAKIImsbwuNJSFyOojfsb7BCAQADAgADbQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0GqI5dsO2LEtUiMDQakKYtv3AAGWwQACNRhrG6-bEEs0YnIGPVSz0QEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0WqI5dsLmqFPSrpt8WhPl_kAAR119gACjiJrG8LjSUibU6pJuhquIQEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0mqI5dvQpiWTQZgkAAH1BLh6H0tj9QACiSJrG8LjSUgRsW-mM6_KXgEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII02qI5dv3AAHfi36bEc2I0tVfdRNseQACiiJrG8LjSUiNBHCfWjvergEAAwIAA3gAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1GqI5dveUCTJLLDTT0qpPEafTkNrAAKPImsbwuNJSDPuBmGo-ycYAQADAgADeQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1WqI5dunaUon52-NV3idS0dDqs9vAAKLImsbwuNJSO0PpB7bjTMjAQADAgADeQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1mqI5dtZ0Sf09UdBqe5-A8bOcgt6AAKMImsbwuNJSBUPTyNmPBDZAQADAgADeAADPQQ"
    }
]);


// 2-albom: qolgan 1 ta photo
await bot.sendMediaGroup(chatID, [
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIJCmqI6ISpFjqcASv23eY5-XrvdLfXAAL3DGsbb1DASdxZvrkIUoXgAQADAgADeQADPQQ"
    },{
        type: "photo",
        media: "AgACAgIAAxkBAAILi2q5UgWZWgKvvUwi7RYrNxbvF-UeAALAImsbii7ISd_VqP5BVxXpAQADAgADeQADPQQ"
    }
]);


// 3-albom: 5 ta video + 1 photo
await bot.sendMediaGroup(chatID, [
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAAFqiOeEKk4B55rC9rOVj-_8h-SPoAACuksAAhRkGEnfkMJRGBKppz0E"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAWqI54Rr6h5vVTZGTkPQ29rfi391AAK-SwACFGQYSapA5HrU9d6rPQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAmqI54Q2QPAmGOt5-yachdBxppoUAALFSwACFGQYSWLqb6uTU4S6PQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJBmqI6GpTj1KKD2qvmMQZJYJBJfvSAALCpQACwuNJSEEtwdjxdy8_PQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJCGqI6Hp4Xvm_Cp69pUvembBnuLvyAAJnjAACPuSQSXsFkISl9JgVPQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJDGqI6Za4r1dytJrBEaetRwhNQgy9AALEpQACwuNJSJgdN9xUIJ5CPQQ"
    }
]);

    } else {

        delete passkey[chatID];

        await bot.sendMessage(
            chatID,
            "Wrong pass key ❌"
        );
    }

    return;
}

    switch(text) {

        case "Kino":

        
            await bot.sendMessage(
                chatID,
                "Kino bo'limiga xush kelibsiz"
            );

            await bot.sendMessage(
                chatID,
                "Qidirish yo'lini tanlang",
                {
                    reply_markup:{
                        keyboard:[
                            ["orqaga", "kodi orqali", "nomi orqali"]
                        ],
                        resize_keyboard:true
                    }
                }
            );

            break;


        case "orqaga":

            await bot.sendMessage(
                chatID,
                "Asosiy bo'lim",
                {
                    reply_markup:{
                        keyboard:[
                            ["Kino", "Anime", "Stock", "Codes", "Music"]
                        ],
                        resize_keyboard:true
                    }
                }
            );

            break;

            case "Music":

         await  bot.sendMessage(chatID, ` Bor musiclar: \n1: WA-WA-WA Funk \n2:Montagem-Derecao(Mega slowed)\n  3: Heavenly_Jumpstyle\n 4:Rise up\n 5: Andreas Stone With Denniz Jamm - Black Sunrise\n 6: Dive\n 7: Solo leveling `,

             {
               parse_mode: "HTML",
               reply_markup:{
                    inline_keyboard:[
                        [
                             {text: "1", callback_data: "music_1"},
                             {text: "2", callback_data: "music_2"},
                             {text: "3", callback_data: "music_3"},
                             {text: "4", callback_data: "music_4"},
                             {text: "5", callback_data: "music_5"},
                             {text: "6", callback_data: "music_6"},
                             {text: "7", callback_data: "music_7"},
                             {text: "8", callback_data: "music_8"}

                            
                        ]
                    ]
               }
             
             }
            )

                await  bot.sendMessage(chatID, "⬇️",
             {
             
                reply_markup:{
                    keyboard:[
                     ["orqaga"]
                    ],
                    resize_keyboard: true
                }
             }
            )



      break;


        case "kodi orqali":

            await bot.sendMessage(
                chatID,
                "Kino kodini kiriting..."
            );

            await bot.sendMessage(
                chatID,
                "Mavjud kodlar ro'yxati: /kroyxatskibidi"
            );

            break;

            case "nomi orqali": 

            await bot.sendMessage(chatID, "Kino nomini kiriting...")

          break;
        case "/kroyxatskibidi":

            await bot.sendMessage(
                chatID,
                "skibidi toilet - short trailer: 78"
            );

            break;


        case "78":

            console.log("code yozildi");
            
             await bot.sendMessage(chatID, "Yozildi!")

            try {

                await bot.sendVideo(
                    chatID,
                    fs.createReadStream("./videos/skibidi.mp4")
                );

                

                console.log("video yuborildi");

            } catch(error){

                console.log(error);

            }

            break;


        case "/start":
              console.log(username);
              
            await bot.sendPhoto(
                chatID,
                "./pictures/hello.png",
                {
                    caption:
`hello <code>${firstname}</code> 😉

mavjud commandlar:
 /start | /freebobux | /time | /stock | /sticker | /photos \n | /my` ,
        parse_mode: "HTML"       }
            );


            setTimeout(() => {

                bot.sendMessage(
                    chatID,
                    "Tanlang",
                    {
                        reply_markup:{
                            keyboard:[
                                ["Kino", "anime", "stock", "codes", "Music"]
                            ],
                            resize_keyboard:true
                        }
                    }
                );

            },3000);


            break;


        case "/time":

            const time = new Date().toLocaleTimeString(
                "en-US",
                {
                    timeZone:"Asia/Tashkent",
                    hour:"2-digit",
                    minute:"2-digit",
                    second: "2-digit",
                    hour12:true
                }
            );

            await bot.sendMessage(
                chatID,
                `Hozirgi vaqt ${time}`
            );

            break;



        case "😤":

            await bot.sendMessage(
                chatID,
                "🤣"
            );

            break;


        case "salom":

            await bot.sendMessage(
                chatID,
                "Salom, menga faqat commandlar orqali murojaat qiling!"
            );

            break;


      case "/stock":

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1",
            {
                // headers: {
                //     "Content-Type": "application/json",
                //     "x-rapidapi-host": "blox-fruit-stock-fruit.p.rapidapi.com",
                //     "x-rapidapi-key": process.env.RAPIDAPI_KEY
                // }
            }
        );

        const res = await response.json();


        const stock = res;


        


        if (!stock || Object.keys(stock).length === 0) {

            await bot.sendMessage(
                chatID,
                "🍎 Hozircha stockda hech narsa yo'q 😊"
            );

            break;
        }


        console.log(stock);


        await bot.sendMessage(
            chatID,
            `🍎 Blox Fruits Stock:\n\n${JSON.stringify(stock, null, 2)}`
        );


    } catch (err) {

        console.log("Stock error:", err.message);


        await bot.sendMessage(
            chatID,
            "❌ Stockni olishda xatolik yuz berdi 😔"
        );

    }

break;

 case "/cringe":
 console.log(username);
 
 if(username === "Motiondibob"){
     bot.sendMessage(chatID, "Hello!", username);
    // 1-albom: 10 ta photo
await bot.sendMediaGroup(chatID, [
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIzWqI5duRuwfYMbcVoU0Yj1loc5grAAKHImsbwuNJSCVhbXvx6r6QAQADAgADeAADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIzmqI5dvzWFVa2zphJvnytJe8nlJvAAKNImsbwuNJSN9FRHA59fJiAQADAgADeAADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIIz2qI5dsUfmc33m4NGitm3hdSJzLnAAKIImsbwuNJSFyOojfsb7BCAQADAgADbQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0GqI5dsO2LEtUiMDQakKYtv3AAGWwQACNRhrG6-bEEs0YnIGPVSz0QEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0WqI5dsLmqFPSrpt8WhPl_kAAR119gACjiJrG8LjSUibU6pJuhquIQEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII0mqI5dvQpiWTQZgkAAH1BLh6H0tj9QACiSJrG8LjSUgRsW-mM6_KXgEAAwIAA3kAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII02qI5dv3AAHfi36bEc2I0tVfdRNseQACiiJrG8LjSUiNBHCfWjvergEAAwIAA3gAAz0E"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1GqI5dveUCTJLLDTT0qpPEafTkNrAAKPImsbwuNJSDPuBmGo-ycYAQADAgADeQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1WqI5dunaUon52-NV3idS0dDqs9vAAKLImsbwuNJSO0PpB7bjTMjAQADAgADeQADPQQ"
    },
    {
        type: "photo",
        media: "AgACAgIAAxkBAAII1mqI5dtZ0Sf09UdBqe5-A8bOcgt6AAKMImsbwuNJSBUPTyNmPBDZAQADAgADeAADPQQ"
    }
]);


// 2-albom: qolgan 1 ta photo
await bot.sendMediaGroup(chatID, [
    {
        type: "photo",
        media: "AgACAgIAAxkBAAIJCmqI6ISpFjqcASv23eY5-XrvdLfXAAL3DGsbb1DASdxZvrkIUoXgAQADAgADeQADPQQ"
    },{
        type: "photo",
        media: "AgACAgIAAxkBAAILi2q5UgWZWgKvvUwi7RYrNxbvF-UeAALAImsbii7ISd_VqP5BVxXpAQADAgADeQADPQQ"
    }
]);


// 3-albom: 5 ta video + 1 photo
await bot.sendMediaGroup(chatID, [
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAAFqiOeEKk4B55rC9rOVj-_8h-SPoAACuksAAhRkGEnfkMJRGBKppz0E"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAWqI54Rr6h5vVTZGTkPQ29rfi391AAK-SwACFGQYSapA5HrU9d6rPQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJAmqI54Q2QPAmGOt5-yachdBxppoUAALFSwACFGQYSWLqb6uTU4S6PQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJBmqI6GpTj1KKD2qvmMQZJYJBJfvSAALCpQACwuNJSEEtwdjxdy8_PQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJCGqI6Hp4Xvm_Cp69pUvembBnuLvyAAJnjAACPuSQSXsFkISl9JgVPQQ"
    },
    {
        type: "video",
        media: "BAACAgIAAxkBAAIJDGqI6Za4r1dytJrBEaetRwhNQgy9AALEpQACwuNJSJgdN9xUIJ5CPQQ"
    }
]);

     return;
    }
    bot.sendMessage(chatID, "Sorry you can't use this command , this command avieable only for @Motiondibob")
    bot.sendMessage(chatID, "or you can enter the pass key to use this command!", {
        reply_markup: {
            inline_keyboard: [
                [
                    {text: "Okay✅", callback_data: "cringe_okay"},
                    {text: "cancel❌", callback_data: "cringe_cancel"}


                ]
            ]
        }
    });



 break;


        default:

          await bot.sendSticker(chatID,"CAACAgIAAxkBAAIMVGq74CqaZg9p7mNTniem5AvgTCaYAAIVPAAClv2JSqAHGPCILGA6PQQ" )        
// await axios.post(
//   `https://api.telegram.org/bot${process.env.TOKEN}/sendMessage`,
//   {
//     chat_id: chatID,
//     text: "A",
//     entities: [
//       {
//         offset: 0,
//         length: 1,
//         type: "custom_emoji",
//         custom_emoji_id: "5328145443106873128"
//       }
//     ]
//   }
// );

            console.log("Bunday command yo'q:", msg.text);

            break;


            case "/sticker":
                bot.sendSticker(chatID, 

                    fs.createReadStream("./stickers/sticker.webp")
                )

                break;

                case "/sybau":
                    bot.sendPhoto(chatID, "./stickers/sticker.webp")

                    break;

                    case "hello": 
                 await  bot.sendPhoto(chatID, "./pictures/image.png")

                    break;

                    case "/photos":
                      bot.sendMessage(chatID, "codelar",{

                    reply_markup: {
                      inline_keyboard: [
                        [
                          {
                              text: "hello",
                              callback_data: "hello"
                          },
                            {
                              text: "/sybau",
                              callback_data: "/sybau"
                           },
                           {
                            text: "Raix",
                            callback_data: "Raix"
                           },
                           {
                          text: "Aizwixx",
                          callback_data: "aiz"
                           },
                        //    {
                        //     text: "videos",
                        //     callback_data: "videos"
                        //    },
                            {
                            text: "auratama",
                            callback_data: "saitama"
                           }, {
                            text :"ko't",
                            callback_data: "ko't"
                           }
                        ]
                      ]
                  }
              });
              break;

            case "/my":
 bot.sendMessage(chatID, "Playlaringiz:\n1: WA-WA-WA Funk \n2:Montagem-Derecao(Mega slowed)\n  3: Heavenly_Jumpstyle\n 4: Rise Up\n 5: Andreas Stone With Denniz Jamm - Black Sunrise\n 6: Dive\n 7: Solo leveling\n 8: Clover legends ",
    {
    reply_markup:{
        inline_keyboard:[
            [
            
                {text: "1", callback_data: "music_1"},
                {text: "2", callback_data: "music_2"},
                {text: "3", callback_data: "music_3"},
                {text: "4", callback_data: "music_4"},
                {text: "5", callback_data: "music_5"},
                {text: "6", callback_data: "music_6"},
                {text: "7", callback_data: "music_7"},
                {text: "8", callback_data: "music_8"}


            ]   
                
        ]
            }
 })
            
           break;
         
            
           case "music_1":
            await bot.sendAudio(chatID, "",{
                 reply_markup:{
        inline_keyboard:[
            [
            
                {text: "A", callback_data: "fav"},

            ]   
                
        ]
            }
            })

            break;
              case "colette":
            case "colette❤️":
                bot.sendSticker(chatID, "CAACAgIAAxkBAAIE2Gps47RAFIcpsbF-1HmjBSNMFjMCAAIBNAAC8qbxSzwhcaxsD0YYPQQ")
                break;

                case "qlash":
                case "Qlash":
                    bot.sendSticker(chatID, "CAACAgIAAxkBAAIE8Wps71Aqgb5ljWGf_nj81oR1Fp6OAAItNwACS2EJSR9_jgyLH804PQQ")

                    break;
                    case "/bot":
                        bot.sendMessage(chatID, "@AniFilmBot");
                        break;

                        case "/freebobux":
                             await bot.sendMessage(
              chatID,
              "Kambag'aaaaaal ishla 😂🖕"
           );

           break;
           case "anime":
           await  bot.sendMediaGroup(chatID, filter1)
           if(filter2.length > 0){

               await  bot.sendMediaGroup(chatID, filter2)
           }
            break;

              case "/thing":
                case "/Thing":
                            if(username === "Motiondibob"){
                            await    bot.sendPhoto(chatID, "AgACAgIAAxkBAAIJvmqKBI98L6FIr-sqdLX7F_T0fQarAAJXH2sbRCBQSO3Cd9HX_pWGAQADAgADeAADPQQ")
                            } 
              break;

              case"hi":
              await bot.sendMessage(`Hello<code>${username}😊</code>.`,{
                parse_mode:"HTML"
              })
              break;
                       
               
                   

                        }

});
}


module.exports = messages