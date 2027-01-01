import { useState } from 'react'
import { PhotoError, sendAd } from '../lib/submit.js'

export default function Submit() {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setSending(true)
    setStatus('')
    try {
      await sendAd({
        photo: data.get('photo'),
        about: data.get('about').trim(),
        comic: data.get('comic').trim(),
        credit: data.get('credit').trim(),
      })
      form.reset()
      setStatus('Thank you! Your ad is on its way.')
    } catch (error) {
      // What was filled in stays, so it can be sent again.
      console.error(error)
      setStatus(error instanceof PhotoError ? 'That photo can’t be used. Please try a JPEG or PNG.' : 'Your ad did not send. Please try again.')
    }
    setSending(false)
  }

  return (
    <>
      <h1>Have an ad that’s not listed?</h1>
      <p>Send it in. We can credit you, or not, as you like.</p>
      <form onSubmit={submit}>
        <label>Photo <input type="file" name="photo" accept="image/*" required /></label>
        <label>What is the ad for? <input name="about" maxLength={200} required pattern=".*\S.*" /></label>
        <label>Comic and year, if you know <input name="comic" maxLength={200} /></label>
        <label>Credit me as (leave empty for no credit) <input name="credit" maxLength={200} /></label>
        <label className="check"><input type="checkbox" required /> I took this photo myself</label>
        <button className="send" disabled={sending}>{sending ? 'Sending…' : 'Send'}</button>
        <p role="status">{status}</p>
      </form>
    </>
  )
}
