import React from 'react'
import ReactDOM from 'react-dom/client'
import EnabledSubmitForm from './components/EnabledSubmitForm'
import '@trussworks/react-uswds/lib/uswds.css'
import '@trussworks/react-uswds/lib/index.css'
import './enabled-submit-demo.css'

ReactDOM.createRoot(document.getElementById('enabled-submit-root')).render(
  <React.StrictMode>
    <main className="enabled-submit-demo">
      <h1>Enabled Submit Form</h1>
      <EnabledSubmitForm />
    </main>
  </React.StrictMode>,
)
