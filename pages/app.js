// pages/_app.js
import '../styles/globals.css'   // seu CSS global
import '../styles/navbar.module.css' // não estraga se for importado também (opcional)
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" />
        <title>Quantum Cert</title>
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
