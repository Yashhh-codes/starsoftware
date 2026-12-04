import React from 'react';
import WorkflowDemo from './WorkflowDemo';

// Star's Workflow Studio: an MTR workflow is described in plain words and the
// studio builds it (an HTML walkthrough of the Star team's recording).
export default function WorkflowStudio() {
  return (
    <section className="sec sec-soft" id="workflow-studio">
      <div className="wrap">
        <h2 className="wfs-h">
          <span className="oa-k"><i aria-hidden="true" />Workflow Studio</span>
          Don&rsquo;t build workflows. <span className="wfs-grad">Just tell AI what to do.</span>
        </h2>

        <div className="showcase wfs-showcase">
          <WorkflowDemo />
        </div>
      </div>
    </section>
  );
}
