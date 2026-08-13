const music = document.getElementById("music");

const playButton =
    document.getElementById("playButton");

const visualizer =
    document.getElementById("visualizer");

const effects =
    document.getElementById("effects");


/* ==================================================
   PAGE CHANGE
================================================== */

function nextPage(number) {

    const current =
        document.querySelector(".page.active");

    const next =
        document.getElementById(
            "page" + number
        );


    if (!next) return;


    current.classList.remove("active");


    setTimeout(() => {

        next.classList.add("active");

        createHearts(6);


        /* เริ่มข้อความ Email */

        if (number === 2) {

            startEmailTyping();

        }


        /* เริ่มจดหมาย */

        if (number === 5) {

            startLetterTyping();

        }

    }, 100);

}


/* ==================================================
   ENVELOPE
================================================== */

function openEnvelope() {

    const envelope =
        document.querySelector(".envelope");


    if (envelope.classList.contains("open")) {
        return;
    }


    envelope.classList.add("open");


    createHearts(15);


    setTimeout(() => {

        nextPage(2);

    }, 850);

}


/* ==================================================
   EMAIL TYPEWRITER
================================================== */

const emailMessage =
    "ต่อไปจะมีอะไรอีกนะ ฮ่าฮ่า!!!!";

let emailIndex = 0;

let emailStarted = false;


function startEmailTyping() {

    if (emailStarted) return;

    emailStarted = true;

    const element =
        document.getElementById(
            "emailTyping"
        );


    function type() {

        if (
            emailIndex <
            emailMessage.length
        ) {

            element.innerHTML +=
                emailMessage.charAt(
                    emailIndex
                );

            emailIndex++;

            setTimeout(type, 55);

        }

    }


    type();

}


/* ==================================================
   LETTER TYPEWRITER
================================================== */

const letterText = `

ขอบคุณที่ตอนนั้นมาจีบเรานะอย่าลืมเทอนั่นเเหละที่จีบเรา

ตั้งแต่มีเธอเข้ามา
มันก็เเบบว่าตลกๆมากๆชีวิตเรา

การมีเทอเรารู้สึกเหมือนมีตัวเราอีกคนนึงเลยทำอะไรเเล้วรู้ตลอดว่ายังไง
ไมรู้จะอธิบายยังไงเเต่เรารู้สึกว่าเทอคือทุกๆอย่างจริงๆ

เราขอโทษที่ชอบทำเทอเสียใจอยู่บ่อยๆนะ
เราจะพยายามดีขึ้นกว่านี้เพื่อที่จะได้อยู่กับเทอไปนานๆ

เราจะบอกว่า

เรารักเทอไม่เคยน้องลงเลยจริงๆตั้งเเต่วันเเรก
ไม่ว่าจะพูดยังไงเเต่มันเป็นสิ่งที่เรามั่นใจมากที่สุดจริงๆ
เรารักเทอนะข้าวรักจริงๆ

วันเกิดปีนี้ขอโทษที่ไม่ได้อยู่ด้วยนะ
อาทิตหน้าจัดเต็ม mbk ไปให้เทอดูไฮคิวเราก็รักไฮคิวเหมือนกันนะะะะอยากไปปปปกับเทอ

วันเกิดขอให้เทอมีความสุขมากๆนะ
ไม่ใช่เฉพาะวันนี้หรอกทุกๆวันเลยนับจากนี้

ขอให้เธอยิ้มเยอะๆเทอยิ่มเเล้วมีลักยิ้มน่ารักมาก
ชีวิตจริงเราไม่กล้าพูดอะไรเเบบนี้หรอกเเต่น่ารักจริงๆ
เวลาเทอทำตัวตลกเเล้วมันตลกจริงๆนะ

ถ้ามีวันไหนที่ข้าวเหนื่อยจำไว้ว่าเราอยู่ข้างเทอเสมอเลยจริงๆ
ไม่ว่าจะผิดหรือถูกเราอยู่กับเทอนะ

อย่าลืมว่ายังมีเรา
อยู่กับเทอตลอดดดเเน่นอนนนนนนนเข้าใจมั้ย

เเฮปปี้เบิร์ดเดย์รวงข้าว

ไม่ต้องไปลงสตอรี่นะเขินเข้าใจไหมมมมม
เราอยากพิมอีกเยอะเลยเเต่ปวดนิ้วเเล้วววว ไว้บอกไปเรื่อยๆนะ

กัทรักข้าวนะ
`;


let letterIndex = 0;

let letterStarted = false;


function startLetterTyping() {

    if (letterStarted) return;

    letterStarted = true;


    const element =
        document.getElementById(
            "longLetter"
        );


    function type() {

        if (
            letterIndex <
            letterText.length
        ) {

            element.innerHTML +=
                letterText.charAt(
                    letterIndex
                );

            letterIndex++;

            setTimeout(type, 25);

        }

    }


    type();

}


/* ==================================================
   MUSIC
================================================== */

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {

                playButton.innerText =
                    "❚❚";

                visualizer.classList.add(
                    "playing"
                );

                createHearts(5);

            })
            .catch(() => {

                alert(
                    "ไม่สามารถเปิดเพลงได้ กรุณาตรวจสอบไฟล์ birthday.mp3"
                );

            });

    } else {

        music.pause();

        playButton.innerText =
            "▶";

        visualizer.classList.remove(
            "playing"
        );

    }

}


/* ==================================================
   HEART EFFECT
================================================== */

function createHearts(amount = 5) {

    const icons = [
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement("div");


        heart.className =
            "effect-heart";


        heart.innerText =
            icons[
                Math.floor(
                    Math.random() *
                    icons.length
                )
            ];


        heart.style.left =
            Math.random() * 100 + "%";


        heart.style.fontSize =
            (13 +
            Math.random() * 18)
            + "px";


        heart.style.animationDuration =
            (3 +
            Math.random() * 3)
            + "s";


        effects.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 6500);

    }

}


/* ==================================================
   IMAGE POPUP
================================================== */

function showImage(src) {

    const popup =
        document.getElementById(
            "imagePopup"
        );

    const image =
        document.getElementById(
            "popupImage"
        );


    image.src = src;

    popup.classList.add("show");

}


function closeImage() {

    const popup =
        document.getElementById(
            "imagePopup"
        );

    popup.classList.remove("show");

}


/* ==================================================
   RANDOM SMALL HEARTS
================================================== */

setInterval(() => {

    const activePage =
        document.querySelector(
            ".page.active"
        );


    if (!activePage) return;


    /* เฉพาะหน้า Birthday */

    if (
        activePage.id === "page3"
    ) {

        createHearts(1);

    }

}, 2000);


/* ==================================================
   KEYBOARD ESC
================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeImage();

        }

    }
);