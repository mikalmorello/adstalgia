// The shared form (public/contact-form.js). Messages go to the owner's inbox through Formspree.
export default function Contact() {
  return (
    <>
      <h1>Have an ad that’s not listed?</h1>
      <p>Send it in. We can credit you, or not, as you like.</p>
      <contact-form site="Adstalgia" form-id="xbgybwyp" extra="Credit me as (leave empty for no credit)"></contact-form>
    </>
  )
}
