import React from 'react'
import ReactDOM from 'react-dom/client'
import MultiSelectComboBox from './components/MultiSelectComboBox'
import '@trussworks/react-uswds/lib/uswds.css'
import '@trussworks/react-uswds/lib/index.css'
import './components/MultiSelectComboBox.css'

const demoRoot = document.getElementById('design-system-multiselect-demo')

if (demoRoot) {
  ReactDOM.createRoot(demoRoot).render(
    <React.StrictMode>
      <MultiSelectComboBox />
    </React.StrictMode>,
  )
}
