import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="utf-8" />
          <meta name="theme-color" content="#000000" />
          <meta name="robots" content="follow, index" />
          <meta property="og:site_name" content="Adriana Ceric" />
        </Head>
        <body>
          <svg
            style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
            aria-hidden="true"
          >
            <defs>
              <filter id="hand-drawn" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.035"
                  numOctaves="4"
                  seed="5"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="3"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter id="watercolor-splash" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.015"
                  numOctaves="5"
                  seed="8"
                  result="noise"
                />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" />
              </filter>
            </defs>
          </svg>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
