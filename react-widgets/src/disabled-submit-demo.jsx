import React from 'react'
import ReactDOM from 'react-dom/client'
import DisabledSubmitForm from './components/DisabledSubmitForm'
import '@trussworks/react-uswds/lib/uswds.css'
import '@trussworks/react-uswds/lib/index.css'
import './disabled-submit-demo.css'

ReactDOM.createRoot(document.getElementById('disabled-submit-root')).render(
  <React.StrictMode>
    <main className="disabled-submit-demo">
      <h1>Disabled Submit Form</h1>
      <DisabledSubmitForm />
    </main>
  </React.StrictMode>,
)
