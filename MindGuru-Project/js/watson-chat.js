/**
 * IBM Watson Orchestrate Chat Widget Loader
 * Agent: MindGuru — Mental Health & Suicide Prevention
 * Region: au-syd | Platform: IBM Cloud
 */
window.wxOConfiguration = {
  orchestrationID: "779bf8b688cb4bbbb421b41f89fe7d17_ac575a86-30b8-46f9-bf6c-dd6f62d8d7cb",
  hostURL: "https://au-syd.watson-orchestrate.cloud.ibm.com",
  rootElementID: "root",
  deploymentPlatform: "ibmcloud",
  crn: "crn:v1:bluemix:public:watsonx-orchestrate:au-syd:a/779bf8b688cb4bbbb421b41f89fe7d17:ac575a86-30b8-46f9-bf6c-dd6f62d8d7cb::",
  chatOptions: {
    agentId: "75d3f732-84a7-437f-a7b0-0579abbd9016"
  }
};

setTimeout(function () {
  var script = document.createElement('script');
  script.src = window.wxOConfiguration.hostURL + '/wxochat/wxoLoader.js?embed=true';
  script.addEventListener('load', function () {
    wxoLoader.init();
  });
  document.head.appendChild(script);
}, 0);
