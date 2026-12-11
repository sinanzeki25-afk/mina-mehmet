console.log("SCRIPT.JS ÇALIŞIYOR ❤️");

/* ==================================================
   GÜNLÜK ŞARKI LİSTESİ
================================================== */

const dailySongs = [
    {
        title: "Med Cezir",
        artist: "Levent Yüksel",
        id: "2wwfz934Be5gDAIZktSaUs"
    },
    {
        title: "Kandırdım",
        artist: "Kenan Doğulu",
        id: "4HuYkE2g6IV8iQjkqkynBu"
    },
    {
        title: "Aşktan Ne Haber",
        artist: "Sezen Aksu",
        id: "5Ftku2ydxC3nkYHlkZU5Tx"
    },
    {
        title: "Merak Etme Sen",
        artist: "Ferdi Tayfur",
        id: "6FM9XeNGodJPCsrTR0CE8w"
    },
    {
        title: "İşim Olmaz",
        artist: "Yıldız Tilbe",
        id: "3aNLb5wo8gxb24YZUGMfbv"
    },
    {
        title: "Sana Değer",
        artist: "Yıldız Tilbe",
        id: "4eMwobkGjF1KlhGrMA3lGy"
    },
    {
        title: "Beni Hatırla",
        artist: "Nazan Öncel",
        id: "48Ldt3JkOLelOzhtL0wG2l"
    },
    {
        title: "Seni Özlüyorum",
        artist: "Gazapizm",
        id: "3kXbPFT8z6iEbkplTrousF"
    },
    {
        title: "Şivesi Sensin Aşkın",
        artist: "Yıldız Tilbe",
        id: "6a0erEKjQmdWH6OzremXOW"
    }
];


/* ==================================================
   GÜNLÜK ŞARKI
================================================== */

function updateDailySong() {

    const songTitle =
        document.getElementById("dailySongTitle");

    const songArtist =
        document.getElementById("dailySongArtist");

    const spotifyFrame =
        document.getElementById("dailySpotify");

    if (!songTitle || !songArtist || !spotifyFrame) {
        return;
    }

    const songStartDate = new Date(2026, 11, 11);
    const today = new Date();

    songStartDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const difference =
        today.getTime() - songStartDate.getTime();

    const dayNumber =
        Math.floor(difference / 86400000);

    const songIndex =
        (
            dayNumber % dailySongs.length +
            dailySongs.length
        ) % dailySongs.length;

    const song = dailySongs[songIndex];

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    spotifyFrame.src =
        "https://open.spotify.com/embed/track/" +
        song.id +
        "?utm_source=generator";

    console.log(
        "BUGÜNÜN ŞARKISI:",
        song.title,
        "-",
        song.artist
    );
}


/* ==================================================
   GÜN SAYACI
================================================== */


function updateLoveCounter() {

    const startDate = new Date(2026, 3, 1);

    function update() {

        const now = new Date();

        const yearsElement = document.getElementById("counterYears");
        const monthsElement = document.getElementById("counterMonths");
        const daysElement = document.getElementById("counterDays");
        const hoursElement = document.getElementById("counterHours");
        const minutesElement = document.getElementById("counterMinutes");
        const secondsElement = document.getElementById("counterSeconds");

        if (!yearsElement || !monthsElement || !daysElement ||
            !hoursElement || !minutesElement || !secondsElement) {
            return;
        }

        if (now < startDate) return;

        let years = now.getFullYear() - startDate.getFullYear();

        let anchor = new Date(startDate);
        anchor.setFullYear(startDate.getFullYear() + years);

        if (anchor > now) {
            years--;
            anchor = new Date(startDate);
            anchor.setFullYear(startDate.getFullYear() + years);
        }

        let months =
            (now.getFullYear() - anchor.getFullYear()) * 12 +
            now.getMonth() - anchor.getMonth();

        let monthAnchor = new Date(anchor);
        monthAnchor.setMonth(anchor.getMonth() + months);

        if (monthAnchor > now) {
            months--;
            monthAnchor = new Date(anchor);
            monthAnchor.setMonth(anchor.getMonth() + months);
        }

        let remaining = now - monthAnchor;

        const days = Math.floor(remaining / 86400000);
        remaining %= 86400000;

        const hours = Math.floor(remaining / 3600000);
        remaining %= 3600000;

        const minutes = Math.floor(remaining / 60000);
        remaining %= 60000;

        const seconds = Math.floor(remaining / 1000);

        yearsElement.textContent = years;
        monthsElement.textContent = months;
        daysElement.textContent = days;
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    update();

    if (window.loveCounterInterval) {
        clearInterval(window.loveCounterInterval);
    }

    window.loveCounterInterval = setInterval(update, 1000);
}


/* ==================================================
   MEKTUP
================================================== */

function setupLetter() {

    const letterButton =
        document.getElementById("letterButton");

    const letterContent =
        document.getElementById("letterContent");

    if (!letterButton || !letterContent) {
        return;
    }

    letterButton.addEventListener("click", function () {

        letterContent.classList.toggle("show");

        if (letterContent.classList.contains("show")) {
            letterButton.textContent = "Mektubu Kapat";
        } else {
            letterButton.textContent = "Mektubu Aç ❤️";
        }

    });
}


/* ==================================================
   SUPABASE AYARLARI
================================================== */

const SUPABASE_URL =
    "https://sqkeqrisdqybjaftmeae.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_OyGnoKflzG-1znzls89FPw_OuPx4gjI";

const NOTES_API =
    SUPABASE_URL + "/rest/v1/notes";

/* ==================================================
   GÜVENLİ METİN
================================================== */

function escapeHtml(text) {

    const div = document.createElement("div");

    div.textContent = text ?? "";

    return div.innerHTML;
}


/* ==================================================
   NOTLARI GETİR
================================================== */

async function loadNotes() {

    const notesList =
        document.getElementById("notesList");

    if (!notesList) {
        return;
    }

    try {

        const response = await fetch(
            NOTES_API + "?select=*&order=created_at.desc",
            {
                method: "GET",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY
                }
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error("NOTLAR GETİRİLEMEDİ:", errorText);

            notesList.textContent = "Notlar yüklenemedi.";

            return;
        }

        const notes = await response.json();

        notesList.innerHTML = "";

        if (notes.length === 0) {

            notesList.innerHTML =
                "<p>Henüz hiç not yok. İlk notu sen bırak ❤️</p>";

            return;
        }

        notes.forEach(function (note) {

            const noteCard =
                document.createElement("div");

            noteCard.className = "note-card";

            const date = new Date(note.created_at);

            const formattedDate =
                date.toLocaleDateString("tr-TR") +
                " " +
                date.toLocaleTimeString("tr-TR", {
                    hour: "2-digit",
                    minute: "2-digit"
                });

            noteCard.innerHTML = `
                <div class="note-author">
                    ❤️ ${escapeHtml(note.author || "Mehmet")}
                </div>

                <div class="note-text">
                    ${escapeHtml(note.text)}
                </div>

                <div class="note-footer">

                    <span class="note-date">
                        ${formattedDate}
                    </span>

                    <button
                        class="delete-note-button"
                        type="button"
                        onclick="deleteNote(${Number(note.id)})">
                        Notu Sil
                    </button>

                </div>
            `;

            notesList.appendChild(noteCard);

        });

    } catch (error) {

        console.error("NOTLAR HATASI:", error);

        notesList.textContent =
            "Notlar yüklenirken hata oluştu.";
    }
}


/* ==================================================
   NOT EKLE
================================================== */

async function addNote() {

    const noteInput =
        document.getElementById("noteInput");

    const addNoteButton =
        document.getElementById("addNoteButton");

    const noteAuthor =
        document.getElementById("noteAuthor");

    if (!noteInput || !addNoteButton || !noteAuthor) {
        return;
    }

    const text = noteInput.value.trim();

    const author = noteAuthor.value;

    if (!text) {

        alert("Önce bir not yaz ❤️");

        return;
    }

    if (author !== "Mina" && author !== "Mehmet") {

        alert("Lütfen isim seç.");

        return;
    }

    addNoteButton.disabled = true;
    addNoteButton.textContent = "Ekleniyor...";

    try {

        const response = await fetch(
            NOTES_API,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY,
                    "Prefer": "return=minimal"
                },

                body: JSON.stringify({
                    text: text,
                    author: author
                })
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error("NOT EKLENEMEDİ:", errorText);

            alert(
                "Not eklenemedi.\n\n" + errorText
            );

            return;
        }

        noteInput.value = "";

        await loadNotes();

    } catch (error) {

        console.error("NOT EKLEME HATASI:", error);

        alert("Not eklenirken bağlantı hatası oluştu.");

    } finally {

        addNoteButton.disabled = false;
        addNoteButton.textContent = "Not Bırak ❤️";
    }
}


/* ==================================================
   NOT SİL
================================================== */

async function deleteNote(id) {

    const confirmed = confirm(
        "Bu notu silmek istediğine emin misin?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(
            NOTES_API + "?id=eq." + encodeURIComponent(id),
            {
                method: "DELETE",

                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY,
                    "Prefer": "return=minimal"
                }
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error("NOT SİLİNEMEDİ:", errorText);

            alert("Not silinemedi.\n\n" + errorText);

            return;
        }

        await loadNotes();

    } catch (error) {

        console.error("NOT SİLME HATASI:", error);

        alert("Not silinirken bağlantı hatası oluştu.");
    }
}


/* ==================================================
   NOT SİSTEMİNİ BAŞLAT
================================================== */

function setupNotes() {

    const noteInput =
        document.getElementById("noteInput");

    const addNoteButton =
        document.getElementById("addNoteButton");

    const notesList =
        document.getElementById("notesList");

    if (!noteInput || !addNoteButton || !notesList) {
        console.error("Not sistemi HTML elemanları bulunamadı.");
        return;
    }

    /* İsim seçme alanını oluştur */

    let authorSelect =
        document.getElementById("noteAuthor");

    if (!authorSelect) {

        authorSelect = document.createElement("select");

        authorSelect.id = "noteAuthor";
        authorSelect.className = "note-author-select";

        authorSelect.innerHTML = `
            <option value="Mehmet">Mehmet ❤️</option>
            <option value="Mina">Mina ❤️</option>
        `;

        noteInput.parentNode.insertBefore(
            authorSelect,
            noteInput
        );
    }

    /* Butona tekrar tekrar olay eklenmesini önle */

    if (addNoteButton.dataset.notesReady !== "true") {

        addNoteButton.addEventListener("click", addNote);

        addNoteButton.dataset.notesReady = "true";
    }

    loadNotes();
}


/* ==================================================
   PUSH BİLDİRİMLERİ
================================================== */

const VAPID_PUBLIC_KEY = "BMYPxTZPNjru7TpxHcLNiWReqAF0HqncC8JmB0iP9TGn4rGw7J7s1dgphEUsGETtGMV9Dkz5Fu5ggb0WlbMSDgE";


function urlBase64ToUint8Array(base64String) {

    const padding =
        "=".repeat((4 - base64String.length % 4) % 4);

    const base64 =
        (base64String + padding)
            .replace(/-/g, "+")
            .replace(/_/g, "/");

    const rawData = window.atob(base64);

    const outputArray =
        new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {

        outputArray[i] = rawData.charCodeAt(i);
    }

    return outputArray;
}



async function setupPushNotifications() {
    const button = document.getElementById("enableNotifications");
    const status = document.getElementById("notificationStatus");

    if (!button || !("serviceWorker" in navigator) ||
        !("PushManager" in window) || !("Notification" in window)) {
        return;
    }

    if (!VAPID_PUBLIC_KEY) {
        if (status) status.textContent = "Bildirim sistemi kuruluyor...";
        return;
    }

    try {
        const registration =
            await navigator.serviceWorker.register("./sw.js");

        button.onclick = async function () {
            try {
                button.disabled = true;
                button.textContent = "Hazırlanıyor...";

                const permission = await Notification.requestPermission();

                if (permission !== "granted") {
                    if (status) status.textContent = "Bildirim izni verilmedi.";
                    button.disabled = false;
                    button.textContent = "🔔 Bildirimleri Aç";
                    return;
                }

                let subscription =
                    await registration.pushManager.getSubscription();

                if (!subscription) {
                    subscription = await registration.pushManager.subscribe({
                        userVisibleOnly: true,
                        applicationServerKey:
                            urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
                    });
                }

                const subscriptionJSON = subscription.toJSON();

                let deviceId = localStorage.getItem("minaDeviceId");

                if (!deviceId) {
                    deviceId = crypto.randomUUID();
                    localStorage.setItem("minaDeviceId", deviceId);
                }

                const response = await fetch(
                    SUPABASE_URL + "/rest/v1/push_subscriptions",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "apikey": SUPABASE_KEY,
                            "Authorization": "Bearer " + SUPABASE_KEY,
                            "Prefer": "return=minimal"
                        },
                        body: JSON.stringify({
                            endpoint: subscriptionJSON.endpoint,
                            subscription: subscriptionJSON,
                            device_id: deviceId
                        })
                    }
                );

                if (!response.ok && response.status !== 409) {
                    const errorText = await response.text();
                    throw new Error(errorText);
                }

                if (status) {
                    status.textContent = "Bildirimler başarıyla açıldı ❤️";
                }

                button.textContent = "🔔 Bildirimler Açık";
                button.disabled = false;

            } catch (error) {
                console.error("PUSH HATASI:", error);

                if (status) {
                    status.textContent = "HATA: " + error.message;
                }

                button.disabled = false;
                button.textContent = "🔔 Bildirimleri Aç";
            }
        };

    } catch (error) {
        console.error("Service Worker hatası:", error);
    }
}


/* ==================================================
   SİTEYİ BAŞLAT
================================================== */

updateDailySong();

updateLoveCounter();

setupLetter();

setupNotes();

setupPushNotifications();
