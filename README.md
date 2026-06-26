# Real Estate Landing Page — Lead Capture Demo

A standalone, single-file landing page that simulates a real estate
agent's public-facing lead-capture page. When someone submits the form,
their info is sent directly to the **HomeLead CRM** and shows up
instantly as a new client — no manual entry needed.

This is a completely separate project from the CRM. It doesn't share any
code or files with it — it just sends a web request to the CRM's
existing API, the same way a real website form or lead vendor would.

---

## How to try it (with the CRM running)

### Step 1: Start the CRM first

In a terminal, inside the `homelead-crm` folder:

```
npm install
npm start
```

Leave that running. You should see:
```
🏡 HomeLead CRM running at http://localhost:3000
```

### Step 2: Start the landing page's server

In a **second terminal**, inside this `realestate-landing-page` folder:

```
npm install
npm start
```

You should see:
```
🏡 Real estate landing page running at http://localhost:8081
```

### Step 3: Open the landing page

Go to **http://localhost:8081** in your browser — a real address, not a
file. (Opening the HTML file directly by double-clicking it will not
work correctly — see "Why this works" below.)

### Step 4: Fill out the form and submit

You'll see a yellow "Demo mode" bar at the top — this only exists for
testing, so you can confirm or change which CRM address submissions get
sent to. It defaults to `http://localhost:3000`, matching the CRM's
default address. The real, live version of this page wouldn't show that
bar at all.

Pick "I'm buying" or "I'm selling," fill in a name and phone, optionally
pick a property they're interested in from the dropdown (this pulls
real, current listings straight from the CRM), and hit "Send my info."

A few seconds after submitting, the CRM's real bot automatically sends
that person a first message — the same one it sends when an agent clicks
"Send inquiry" in the Messages tab. If they picked a specific property,
the message references that property's real address and price. In demo
mode (no Twilio keys set up on the CRM) this logs to the CRM's terminal
instead of sending an actual text — same as everywhere else in the demo.

### Step 5: Check the CRM

Switch to the CRM tab and go to **Clients** (or Contacts) — the person
you just submitted is already there, tagged with source "Landing page."
If they picked a specific property, they're already linked to it too —
check that property's card and you'll see them listed as interested.

A few seconds after submitting, check **Messages** — you'll see the
bot's first message already sent to them, exactly as if an agent had
clicked "Send inquiry" themselves.

---

## Why this needs its own server

Opening `index.html` by double-clicking it loads it as a raw file
(`file://...`) rather than a real web address. Browsers are stricter
about what a page opened this way is allowed to do — including blocking
the exact kind of request this form needs to send. Running it through
the tiny server in this folder gives it a real `http://localhost:8081`
address, which avoids that restriction entirely.

The CRM's `server.js` already has a small permission setting (CORS) that
lets outside pages like this one send it data — that part was set up
when the photography version of this demo was built, and the real
estate CRM has the same thing.

---

## Using this for a real pitch

For a live demo with a prospect:

1. Have the CRM already running (or deployed somewhere with a real URL,
   not `localhost`)
2. Open this landing page in a separate tab or on your phone
3. Fill it out live in front of them, then immediately switch to the CRM
   and show the new client already sitting in Clients — linked to the
   right property if they picked one

---

## Taking the demo bar out for a real launch

Before using this for a real agent's actual website:

1. Remove the `.demo-bar` div and its CSS, and the small `<input>` it
   contains
2. In the JavaScript, replace every place that reads the CRM URL from
   that input with the actual, fixed URL of the deployed CRM
3. Style/brand the page however the agent or brokerage wants — this
   version uses generic placeholder copy and a blue accent matching the
   CRM, but it's meant to be customized
