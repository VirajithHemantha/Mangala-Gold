/* eslint-disable @next/next/no-img-element */
function Chapter({ n, ta, en }) {
  return (
    <header className="chapter rv" aria-label={en}>
      <span className="chapter-num" aria-hidden="true">{n}</span>
      <svg className="chapter-orn" viewBox="0 0 240 24" aria-hidden="true">
        <path d="M4 12H92M148 12H236" stroke="currentColor" strokeWidth=".8" />
        <path d="M60 12l6-3 6 3-6 3zM168 12l6-3 6 3-6 3z" fill="currentColor" opacity=".7" />
        <path d="M120 2c5 5 5 15 0 20-5-5-5-15 0-20zM120 12c6-6 14-7 20-3-6 4-14 3-20 3zm0 0c-6-6-14-7-20-3 6 4 14 3 20 3z" fill="none" stroke="currentColor" strokeWidth=".9" />
        <circle cx="96" cy="12" r="1.6" fill="currentColor" /><circle cx="144" cy="12" r="1.6" fill="currentColor" />
      </svg>
      <span className="chapter-ta" lang="ta">{ta}</span>
      <span className="chapter-en">{en}</span>
    </header>
  );
}

export default function Invitation() {
  return (
    <>
      <div className="backwash" aria-hidden="true"></div>
      
      
      <div className="gate" id="gate">
        <div className="gate-art">
          <div className="gate-light"></div>
          <div className="leaf leaf-l"></div>
          <div className="leaf leaf-r"></div>
          <i className="lamp lamp-l" aria-hidden="true"></i>
          <i className="lamp lamp-r" aria-hidden="true"></i>
          <button className="seal" id="seal" type="button" aria-label="Open the invitation to open your invitation">
            <span className="seal-ring" aria-hidden="true"></span>
            <span className="seal-ring seal-ring-2" aria-hidden="true"></span>
          </button>
        </div>
        <div className="gate-scrim"></div>
        <div className="gate-text">
          <p className="gate-mantra" lang="ta">ஓம் ஸ்ரீ கணேசாய நமஹ</p>
          <p className="gate-touch" data-plain>Open the invitation</p>
          <p className="gate-sub" lang="ta">அழைப்பிதழைத் திறக்கக் கதவைத் தொடுங்கள்</p>
        </div>
      </div>
      
      
      <main className="col" id="main">
      
        <section className="hero" id="hero">
          <div className="backdrop" aria-hidden="true"><img id="backdrop" src="/assets/sunset.webp" alt="" width="1416" height="3330" /></div>
          <div className="sanctum" aria-hidden="true"><div className="rays"></div></div>
      
          <div className="temple" id="temple">
            <img className="temple-img" src="/assets/marble.webp" width="887" height="1774" alt="" />
            <span className="niche-ring" aria-hidden="true"></span>
      
            <div className="idol" id="idol">
              <div className="idol-halo" aria-hidden="true"></div>
              <img className="idol-art" src="/assets/ganesh.webp" alt="Pillaiyar seated on a pink lotus" width="705" height="1100" />
              <img className="gold-drawing" src="/assets/gold-pillaiyar.webp" alt="" aria-hidden="true" />
            </div>
      
            <div className="arch-text">
              <p className="shubh" lang="ta">திருமண அழைப்பிதழ்</p>
              <h1 className="hero-names" tabIndex="-1"><span className="hn" data-bind="brideFirst">Nilakshi</span> <span className="hn amp">&amp;</span> <span className="hn" data-bind="groomFirst">Kabilan</span></h1>
            </div>
          </div>
      
          <div className="shloka">
            <p className="shloka-sa" lang="ta">அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை<br />பண்பும் பயனும் அது.</p>
            <p className="shloka-en">Love gives family life its character, and virtue gives it purpose.<span className="verse-source">Thirukkural 45</span></p>
          </div>
      
          <canvas className="petals" id="petals" aria-hidden="true"></canvas>
          <button className="skip" id="skip" type="button">தவிர் · Skip</button>
          <a className="cue" href="#invite" aria-label="Scroll to the invitation"><i></i></a>
        </section>
      
        <section className="sec invite" id="invite">
          <Chapter n="I" ta="அன்பு அழைப்பு" en="The Invitation" />
          <p className="tamil rv" lang="ta">விநாயகப் பெருமானின் திருவருளுடன்</p>
          <p className="lead rv">With the blessings of Pillaiyar and our elders</p>
          <h2 className="name" data-split data-bind="brideFirst">Nilakshi</h2>
          <p className="family rv" lang="ta" data-bind="brideTa"></p>
          <p className="lead rv">Daughter of <span data-bind="brideParents"></span></p>
          <p className="with rv">&amp;</p>
          <h2 className="name" data-split data-bind="groomFirst">Kabilan</h2>
          <p className="family rv" lang="ta" data-bind="groomTa"></p>
          <p className="lead rv">Son of <span data-bind="groomParents"></span></p>
          <p className="tamil rv invitation-ta" lang="ta">எமது பிள்ளைகளின் திருமண வைபவத்திற்குத் தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்துமாறு அன்புடன் அழைக்கின்றோம்.</p>
          <p className="lead rv">Our two families warmly invite you and your loved ones to join us in Nallur and bless the couple as they begin married life.</p>
        </section>
      
        <section className="sec when">
          <Chapter n="II" ta="நன்னாளும் இடமும்" en="The Day & The Place" />
          <p className="tamil rv" lang="ta" id="dateTa"></p>
          <div className="date rv" id="date">
            <span className="date-side" id="dateDay">Saturday</span>
            <span className="date-num" id="dateNum">24</span>
            <span className="date-side" id="dateMonth">April 2027</span>
          </div>
          <p className="when-time rv" id="dateTime">Muhurtham at 9:30 AM</p>
          <p className="tamil rv" data-bind="venueTa" lang="ta"></p>
          <p className="venue rv" data-bind="venue">Jaffna Heritage Hotel</p>
          <p className="lead rv" data-bind="place">Nallur, Jaffna, Sri Lanka</p>
          <a className="link rv" id="map" href="#" target="_blank" rel="noopener"><span className="ta" lang="ta">வழிகாட்டி</span>Get directions</a>
        </section>
      
        <section className="sec count">
          <Chapter n="III" ta="காத்திருக்கும் நேரம்" en="The Countdown" />
          <div className="framed rv">
            <p className="tamil" lang="ta">முகூர்த்தத்திற்கு இன்னும்</p><h2 className="title" data-plain>Until the muhurtham</h2>
            <div className="ticks" id="ticks" role="timer" aria-label="Time until the wedding">
              <div className="tick"><span className="num" id="cdD">0</span><span className="unit"><span className="ta" lang="ta">நாட்கள்</span>days</span></div>
              <div className="tick"><span className="num" id="cdH">00</span><span className="unit"><span className="ta" lang="ta">மணி</span>hours</span></div>
              <div className="tick"><span className="num" id="cdM">00</span><span className="unit"><span className="ta" lang="ta">நிமிடம்</span>minutes</span></div>
              <div className="tick"><span className="num" id="cdS">00</span><span className="unit"><span className="ta" lang="ta">நொடி</span>seconds</span></div>
            </div>
            <p className="count-done" id="cdDone" hidden><span className="ta" lang="ta">இன்று திருமண நாள்</span>Today is the wedding day</p>
          </div>
        </section>
      
        <section className="sec rites-sec">
          <Chapter n="IV" ta="மங்கல நிகழ்வுகள்" en="The Celebrations" />
          <p className="tamil rv" lang="ta">திருமண நிகழ்வுகள்</p><h2 className="title" data-split>Wedding events</h2>
          <ol className="rites" id="rites"></ol>
        </section>
      
        <section className="bloom" id="bloom">
          <div className="bloom-pin">
            <div className="bloom-line" id="bloomLine" aria-hidden="true"><i></i></div>
            <div className="bloom-stage" id="bloomStage">
              <div className="bloom-glow" aria-hidden="true"></div>
              <div id="bloomCanvas" aria-hidden="true"></div>
              <img className="bloom-static" id="bloomStatic" src="/assets/lotus.svg" alt="A pink lotus in full bloom" width="1272" height="1466" loading="lazy" />
            </div>
          </div>
        </section>
      
        <section className="sec rsvp" id="rsvp">
          <Chapter n="V" ta="உங்கள் வருகை" en="Your Reply" />
          <div className="tablet" id="tablet">
            <div className="tablet-art" aria-hidden="true"></div>
            <div className="tablet-in">
            <p className="tamil rv" lang="ta">உங்கள் வருகையை உறுதிப்படுத்துங்கள்</p><h2 className="title" data-split>Can you join us?</h2>
            <p className="rsvp-by rv" id="rsvpBy"></p>
      
            <form className="rv" id="rsvpForm" noValidate>
              <div className="field">
                <label className="field-label" htmlFor="rsvpName"><span className="ta" lang="ta">உங்கள் பெயர்</span>Your name</label>
                <input className="field-input" id="rsvpName" name="name" type="text" autoComplete="name" maxLength="120" />
              </div>
              <fieldset className="choice">
                <legend className="field-label"><span className="ta" lang="ta">உங்கள் பதில்</span>Your reply</legend>
                <div className="choice-row">
                  <label className="pill"><input type="radio" id="rsvpYes" name="attending" value="yes" /><span><span className="ta" lang="ta">வருகிறேன்</span>I’ll be there</span></label>
                  <label className="pill"><input type="radio" id="rsvpNo" name="attending" value="no" /><span><span className="ta" lang="ta">வர இயலாது</span>I can’t attend</span></label>
                </div>
              </fieldset>
              <div className="field" id="rsvpGuestsRow" hidden>
                <span className="field-label" id="rsvpGuestsLabel"><span className="ta" lang="ta">உங்களையும் சேர்த்து வருவோர் எண்ணிக்கை</span>Number of guests</span>
                <div className="stepper" role="group" aria-labelledby="rsvpGuestsLabel">
                  <button className="step" id="rsvpLess" type="button" aria-label="One fewer guest">&minus;</button>
                  <output className="step-count" id="rsvpCount" aria-live="polite">1</output>
                  <button className="step" id="rsvpMore" type="button" aria-label="One more guest">+</button>
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rsvpNote"><span className="ta" lang="ta">உணவு ஒவ்வாமை அல்லது வாழ்த்துச் செய்தி</span>Food allergies or a message for the couple</label>
                <textarea className="field-input" id="rsvpNote" name="message" rows="2" maxLength="600"></textarea>
              </div>
              <p className="rsvp-error" id="rsvpError" role="alert" hidden></p>
              <button className="send" id="rsvpSend" type="submit"><span className="ta" lang="ta">WhatsApp வழியாகப் பதிலளிக்கவும்</span>Send RSVP on WhatsApp</button>
            </form>
      
            <div className="rsvp-done" id="rsvpDone" tabIndex="-1" hidden>
              <p className="rsvp-done-title"><span className="ta" lang="ta">இன்னும் ஒரு படி</span>Almost done</p>
              <p className="rsvp-done-text" id="rsvpDoneText"></p>
              <a className="send" id="rsvpReopen" href="#" target="_blank" rel="noopener"><span className="ta" lang="ta">WhatsApp இல் மீண்டும் திறக்கவும்</span>Open WhatsApp again</a>
              <button className="link" id="rsvpChange" type="button"><span className="ta" lang="ta">பதிலை மாற்றவும்</span>Change my reply</button>
            </div>
            </div>
          </div>
        </section>
      
        <section className="closing">
          <img className="closing-art" src="/assets/couple.webp" alt="Newlyweds seated beside the lagoon at dusk" width="1296" height="2304" loading="lazy" />
          <div className="closing-text">
            <p className="tamil rv" lang="ta">உங்கள் வருகையும் வாழ்த்துகளுமே எங்கள் மகிழ்ச்சி!</p>
            <p className="closing-line rv">Your presence and blessings will mean so much to us.</p>
            <p className="closing-names" data-split><span data-bind="brideFirst">Nilakshi</span> &amp; <span data-bind="groomFirst">Kabilan</span></p>
          </div>
        </section>
        <footer className="credit">
          <p>Want a beautiful wedding website like this? Create yours with <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074">invitemint</a></p>
        </footer>
      </main>
    </>
  );
}
