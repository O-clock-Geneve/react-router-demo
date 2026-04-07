export default function Contact({ isConnected }: { isConnected: boolean }) {
  return (
    <>
      <h1>Contactez moi</h1>
      <p>
        {isConnected
          ? "vous êtes connecté bienvenue Benjamin"
          : "connectez vous ! "}
      </p>
      <form action="">
        <label htmlFor="">Name</label>
        <input type="text" />
        <label htmlFor="">surename</label>
        <input type="text" />
        <label htmlFor="">Message</label>
        <textarea></textarea>
      </form>
    </>
  )
}
