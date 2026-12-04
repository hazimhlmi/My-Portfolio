import Page from '../components/Page.jsx'
import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <Page className="notfound">
      <section className="notfound__inner container" data-reveal>
        <p className="notfound__code" aria-hidden="true">404</p>
        <h1 className="h2">
          This page <em>wandered off</em>.
        </h1>
        <p className="body-lg">The link may be broken or the page may have moved.</p>
        <Button to="/">Back to home</Button>
      </section>
    </Page>
  )
}
