import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Page, { PageHero } from '../components/Page.jsx';
import H from '../components/H.jsx';
import { CONTACT } from '../content.js';
import { items } from '../data.js';

export default function Contact() {
  const [q] = useSearchParams();
  const [f, setF] = useState({
    name: '',
    phone: '',
    email: '',
    frag: q.get('f') || 'General enquiry',
    msg: ''
  });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const set = k => e => setF({ ...f, [k]: e.target.value });

  const text = () => `Hello ARYA AGARBATTI,

Name: ${f.name}
Phone: ${f.phone}
Email: ${f.email}
Fragrance: ${f.frag}

${f.msg}`;

  const submit = e => {
    e.preventDefault();
    if (!f.name.trim() || !f.msg.trim() || !(f.phone.trim() || f.email.trim())) {
      setErr('Please add your name, a message and a phone number or email.');
      return;
    }
    setErr('');
    setSent(true);
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Enquiry: ' + f.frag)}&body=${encodeURIComponent(text())}`;
  };

  const wa = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(
    `Hello! I'd like to know more about ${f.frag === 'General enquiry' ? 'your agarbatti' : f.frag + ' agarbatti'}.`
  );

  return (
    <Page title="Contact Us">
      <PageHero
        kicker="Contact us"
        title="Let's talk fragrance."
        lead="Questions about our scents, gifting or bulk orders? Send an enquiry and we'll get back to you."
        img={items[0].scene}
        accent="#b8974a"
        word="Contact"
        tags={['Enquiries', 'Gifting', 'Bulk orders']}
      />

      <section className="sec">
        <div className="contact">
          <div className="c-info" data-stagger>
            <div>
              <h4>Phone</h4>
              <a href={'tel:' + CONTACT.phone.replace(/\s/g, '')}>
                {CONTACT.phone}
              </a>
            </div>

            <div>
              <h4>Email</h4>
              <a href={'mailto:' + CONTACT.email}>
                {CONTACT.email}
              </a>
            </div>

            <div>
              <h4>Address</h4>
              <p>{CONTACT.address}</p>
            </div>

            <div>
              <h4>Hours</h4>
              <p>{CONTACT.hours}</p>
            </div>

            <div>
              <h4>Follow us</h4>
              <p className="soc2">
                {CONTACT.social.map(([t, u]) => (
                  <a key={t} href={u} target="_blank" rel="noreferrer">
                    {t}
                  </a>
                ))}
              </p>
            </div>

            <a className="btn light wa" href={wa} target="_blank" rel="noreferrer">
              Enquire on WhatsApp
            </a>

            
          </div>

          <form className="c-form" onSubmit={submit} noValidate data-reveal>
            <H t="Send an enquiry" tag="h2" />

            <label>
              Name
              <input value={f.name} onChange={set('name')} autoComplete="name" />
            </label>

            <div className="two">
              <label>
                Phone
                <input value={f.phone} onChange={set('phone')} autoComplete="tel" />
              </label>

              <label>
                Email
                <input type="email" value={f.email} onChange={set('email')} autoComplete="email" />
              </label>
            </div>

            <label>
              Fragrance
              <select value={f.frag} onChange={set('frag')}>
                <option>General enquiry</option>
                {items.map(i => <option key={i.n}>{i.n}</option>)}
              </select>
            </label>

            <label>
              Message
              <textarea rows="5" value={f.msg} onChange={set('msg')} />
            </label>

            {err && <p className="err" role="alert">{err}</p>}
            {sent && <p className="ok" role="status">Thank you — your email app should open with your enquiry ready to send.</p>}

            <button className="btn" type="submit">Send enquiry</button>

            <small>
              This form opens your email app. There is no backend or payment on this site.
            </small>
          </form>
        </div>
      </section>
    </Page>
  );
}