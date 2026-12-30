// Draft wording. Needs the owner's approval, and ideally a legal check, before launch.
export default function Rights() {
  return (
    <>
      <h1>Rights</h1>
      <p>The ads belong to their owners. If one is yours and you want it removed, <a href={`${import.meta.env.BASE_URL}contact`}>get in touch</a>.</p>
      <p>You’re welcome to link to and describe this site. Please don’t collect it in bulk or train AI on it.</p>
    </>
  )
}
