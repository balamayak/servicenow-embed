import React, { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    // Inject the ServiceNow embeddable module handler safely in React
    const script = document.createElement("script");
    script.type = "module";
    script.textContent = `
      import { getEmbeddables } from 'https://csmusnow.servicenowservices.com/uxasset/externals/sn_embeddable_core/index.jsdbx';
      getEmbeddables(["sn-embedx-catalog-item-form","sn-embedx-case-form"]);
    `;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem",
        fontFamily: "sans-serif",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #ccc",
          paddingBottom: "1rem",
          marginBottom: "2rem",
        }}
      >
        <h1>ServiceNow Web Embeddable POC</h1>
        <p>React Frontend + ServiceNow Backend</p>
      </header>

      <main>
        {/*  
          Module: LocalHost Module
          Group: Group 1
          Instance: Catalog item 1
        */}
        <sn-embedx-catalog-item-form
	sys-id="56c62944c30102003d3b7bfaa2d3ae36"
	confirmation-text="Request submitted successfully!"
	confirmation-sub-text="Estimated resolution in 24 hours"
	reference-number-label="Reference Number :"
	primary-button-label="View details"
	secondary-button-label="Browse services"
	prefill-fields='{}'
	custom-illustration-size="Auto">
</sn-embedx-catalog-item-form>

        <sn-embedx-case-form
          sys-id="de45c412c312310015519f2974d3ae1b"
          confirmation-text="Case submitted successfully!"
          confirmation-sub-text="Estimated resolution in 24 hours"
          reference-number-label="Reference Number :"
          primary-button-label="View details"
          secondary-button-label="Browse services"
          prefill-fields="{}"
          custom-illustration-size="Auto"
        ></sn-embedx-case-form>
      </main>
    </div>
  );
}

export default App;
