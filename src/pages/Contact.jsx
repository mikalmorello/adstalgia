// This site's own contact form. The form service is not chosen yet, so sending is off.
export default function Contact() {
  return (
    <>
      <h1>Have an ad that’s not listed?</h1>
      <p>Send it in. We can credit you, or not, as you like.</p>
      <p className="notice">This form isn’t connected yet, so nothing can be sent.</p>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Your email <input type="email" name="email" /></label>
        <label>Message <textarea name="message" rows="5" /></label>
        <label>Credit me as (leave empty for no credit) <input name="credit" /></label>
        <label className="check"><input type="checkbox" name="permission" /> If I send a photo, I took it and you may show it.</label>
        <button disabled>Send</button>
      </form>
    </>
  )
}
