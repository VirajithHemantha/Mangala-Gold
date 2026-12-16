/* ------------------------------------------------------------------
   EDIT THIS FILE to make the invitation your own.
   Every name, date and place a guest reads comes from here.
   All the values below are placeholders.
------------------------------------------------------------------- */

window.INVITE = {

  couple: {
    bride: { first: "Nilakshi", last: "Sivakumar" },
    groom: { first: "Kabilan",  last: "Kanagaratnam" }
  },

  parents: {
    brideTa: "சிவகுமார் – கலைவாணி தம்பதியரின் மகள் நிலாக்ஷி",
    groomTa: "கனகரத்தினம் – வசந்தி தம்பதியரின் மகன் கபிலன்",
    bride: "Mrs. Kalaivani and Mr. S. Sivakumar",
    groom: "Mrs. Vasanthi and Mr. K. Kanagaratnam"
  },

  wedding: {
    // The countdown runs to this moment. Keep the +05:30 for Sri Lanka time.
    start: "2027-04-24T09:30:00+05:30",
    venueTa: "யாழ் ஹெரிடேஜ் ஹோட்டல், நல்லூர், யாழ்ப்பாணம், இலங்கை",
    venue: "Jaffna Heritage Hotel",
    place: "Nallur, Jaffna, Sri Lanka",
    map:   "https://www.google.com/maps/search/?api=1&query=Jaffna+Heritage+Hotel+Nallur+Sri+Lanka"
  },

  // Shown in this order. Add or remove as many as you like.
  ceremonies: [
    {
      day: "Friday, 23 April", time: "5:00 PM", whenTa: "ஏப்ரல் 23 · மாலை 5:00",
      title: "Ponnurukku", tamil: "பொன்னுருக்கு",
      detailTa: "மாப்பிள்ளை வீட்டில் உறவினர்கள் முன்னிலையில் தாலிக்கான பொன் உருக்கப்படும்.",
      place: "At the groom’s home, our families gather as the goldsmith melts the gold for the thaali."
    },
    {
      day: "Saturday, 24 April", time: "8:30 AM", whenTa: "ஏப்ரல் 24 · காலை 8:30",
      title: "Groom’s welcome", tamil: "மாப்பிள்ளை வரவேற்பு",
      detailTa: "ஆரத்தி எடுத்து மாப்பிள்ளையை வரவேற்று, மணமகளின் சகோதரர் அவரை மணவறைக்கு அழைத்துச் செல்வார்.",
      place: "After the welcome aarathi, the bride’s brother escorts the groom to the manavarai, the wedding dais."
    },
    {
      day: "Saturday, 24 April", time: "9:00 AM", whenTa: "ஏப்ரல் 24 · காலை 9:00",
      title: "Koorai sari", tamil: "கூறை வழங்குதல்",
      detailTa: "மணமகனின் குடும்பத்தினர் வழங்கும் பட்டுக் கூறையை உடுத்தி மணமகள் மீண்டும் மணவறைக்கு வருவார்.",
      place: "The groom’s family presents the bride with her silk koorai sari. She returns to the manavarai wearing it."
    },
    {
      day: "Saturday, 24 April", time: "9:30 AM", whenTa: "ஏப்ரல் 24 · காலை 9:30",
      title: "Muhurtham", tamil: "சுப முகூர்த்தம்",
      detailTa: "நாதஸ்வரமும் தவிலும் முழங்க மணமகன் மணமகளுக்குத் தாலி கட்டுவார்.",
      place: "As the nadaswaram and thavil sound, the groom ties the thaali. Please join us in blessing the couple."
    },
    {
      day: "Saturday, 24 April", time: "10:00 AM", whenTa: "ஏப்ரல் 24 · காலை 10:00",
      title: "Family blessings", tamil: "ஆசீர்வாதம்",
      detailTa: "மணமக்கள் பெற்றோரிடமும் பெரியோரிடமும் ஆசீர்வாதம் பெறுவர்.",
      place: "The newlyweds seek the blessings of their parents and elders. We invite you to greet them on the wedding dais."
    },
    {
      day: "Saturday, 24 April", time: "11:30 AM", whenTa: "ஏப்ரல் 24 · முற்பகல் 11:30",
      title: "Kalyana virunthu", tamil: "திருமண விருந்து",
      detailTa: "வாழை இலையில் பரிமாறப்படும் யாழ்ப்பாணச் சைவ விருந்தில் குடும்பத்துடன் கலந்துகொள்ளுங்கள்.",
      place: "Join us in the dining hall for a Jaffna vegetarian wedding feast served on banana leaves."
    }
  ],

  rsvp: {
    deadline: "2027-03-24",   // Shown as "Please reply by". Use "" to hide the line.
    maxGuests: 4,             // The most people one reply can include

    // There is no database. Replies go out through WhatsApp.
    // Put your number here, digits with country code, like "94771234567",
    // and guests' replies come straight to you.
    // Left empty, WhatsApp asks each guest who to send the reply to.
    whatsapp: ""
  }
};
