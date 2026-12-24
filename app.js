// AI Nexus browser application: Experiment 002 + existing AI Council.
const $ = (selector) => document.querySelector(selector);
const questionInput = $("#question");
const askButton = $("#ask-button");
const results = $("#results");
const responseGrid = $("#response-grid");
const verdictTitle = $("#verdict-title");
const verdictCopy = $("#verdict-copy");
const consensus = $("#consensus");

function renderCouncil(data) {
  responseGrid.replaceChildren();
  const verdicts = [];
  data.models.forEach((model) => {
    if (model.status === "success") {
      model.perspectives.forEach((member) => {
        const card = document.createElement("article");
        card.className = "response-card";
        const role = document.createElement("div");
        role.className = "role";
        role.textContent = `${model.provider} · ${member.role}`;
        const title = document.createElement("h3");
        title.textContent = member.title;
        const copy = document.createElement("p");
        copy.textContent = member.response;
        card.append(role, title, copy);
        responseGrid.append(card);
      });
      verdicts.push({provider:model.provider,title:model.verdict.title,copy:model.verdict.copy});
    } else {
      const card = document.createElement("article");
      card.className = "response-card";
      const title = document.createElement("h3");
      title.textContent = `${model.provider}: unavailable`;
      const copy = document.createElement("p");
      copy.textContent = model.error || "This provider could not respond.";
      card.append(title,copy);
      responseGrid.append(card);
    }
  });
  verdictTitle.textContent = "THREE MODELS. INDEPENDENT VERDICTS.";
  verdictCopy.replaceChildren();
  verdicts.forEach((item) => {
    const heading = document.createElement("strong");
    heading.textContent = `${item.provider} · ${item.title}`;
    const paragraph = document.createElement("p");
    paragraph.textContent = item.copy;
    paragraph.style.margin = "7px 0 18px";
    verdictCopy.append(heading,paragraph);
  });
  if (!verdicts.length) verdictCopy.textContent = "No provider returned a usable verdict.";
  consensus.textContent = `${data.successful} of ${data.total} independent AI models responded`;
  results.classList.remove("hidden");
  results.scrollIntoView({behavior:"smooth",block:"start"});
}

function councilError(message) {
  responseGrid.replaceChildren();
  const card = document.createElement("article");
  card.className = "response-card";
  const heading = document.createElement("h3");
  heading.textContent = "The Council is temporarily unavailable.";
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  card.append(heading,paragraph);
  responseGrid.append(card);
  verdictTitle.textContent = "THE COUNCIL NEEDS A MOMENT.";
  verdictCopy.textContent = "Your question is still worth asking. Please try again shortly.";
  consensus.textContent = "Connection issue · No verdict generated";
  results.classList.remove("hidden");
}

async function askCouncil() {
  const question = questionInput.value.trim();
  if (!question) { questionInput.focus(); return; }
  askButton.disabled = true;
  askButton.querySelector("span").textContent = "Consulting the Council…";
  results.classList.add("hidden");
  try {
    const response = await fetch("/api/council",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({question})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The Council could not process your question.");
    if (!Array.isArray(data.models) || typeof data.successful !== "number") throw new Error("The Council returned an incomplete response.");
    renderCouncil(data);
  } catch(error) {
    councilError(error.message || "A connection problem occurred. Please try again.");
  } finally {
    askButton.disabled = false;
    askButton.querySelector("span").textContent = "Ask the Council";
  }
}
$("#char-count").textContent = "0 / 400";
questionInput.addEventListener("input",()=>$("#char-count").textContent=`${questionInput.value.length} / 400`);
askButton.addEventListener("click",askCouncil);
questionInput.addEventListener("keydown",(event)=>{if((event.ctrlKey||event.metaKey)&&event.key==="Enter")askCouncil();});
document.querySelectorAll(".suggestion").forEach(button=>button.addEventListener("click",()=>{questionInput.value=button.textContent.trim();$("#char-count").textContent=`${questionInput.value.length} / 400`;questionInput.focus();}));
$("#ask-again").addEventListener("click",()=>{results.classList.add("hidden");questionInput.focus();$("#council").scrollIntoView({behavior:"smooth"});});

const challengeInput=$("#business-challenge");
const runButton=$("#run-collaboration");
const collabResults=$("#collab-results");
const strategyNode=$("#pipe-strategy");
const reviewNode=$("#pipe-review");
const humanGate=$("#human-gate");
const connectors=[$("#pipe-connector-one"),$("#pipe-connector-two")];
let latestRun=null;
challengeInput.addEventListener("input",()=>$("#challenge-count").textContent=`${challengeInput.value.length} / 700`);

function setNode(node,state,label){
  node.classList.remove("active","done","ready","decided");
  if(state)node.classList.add(state);
  node.querySelector(".node-state").textContent=label;
}
function resetPipeline(){
  setNode(strategyNode,"","STANDBY");setNode(reviewNode,"","STANDBY");setNode(humanGate,"","AWAITING RUN");
  connectors.forEach(node=>node.classList.remove("flowing"));
}
function setBusy(busy,label){
  runButton.disabled=busy;
  runButton.querySelector("span").textContent=busy?"Agents working…":"Run collaboration";
  const status=$("#collab-status");
  status.classList.toggle("busy",busy);
  status.innerHTML=`<i></i> ${label}`;
}
function recordDecision(decision){
  if(!latestRun)return;
  latestRun.humanDecision=decision;
  latestRun.decisionRecordedAt=new Date().toISOString();
  const result=$("#decision-result");
  result.textContent=decision==="APPROVED"
    ?"✓ APPROVED · Your decision has been recorded. No external action was triggered."
    :"↗ REJECTED · Your decision has been recorded. No external action was triggered.";
  result.classList.remove("hidden");
  setNode(humanGate,"decided",decision);
  $("#approve-collab").disabled=true;$("#reject-collab").disabled=true;
}
$("#approve-collab").addEventListener("click",()=>recordDecision("APPROVED"));
$("#reject-collab").addEventListener("click",()=>recordDecision("REJECTED"));

runButton.addEventListener("click",async()=>{
  const challenge=challengeInput.value.trim();
  if(!challenge){challengeInput.focus();return;}
  latestRun=null;resetPipeline();collabResults.classList.add("hidden");
  $("#decision-result").classList.add("hidden");
  $("#approve-collab").disabled=false;$("#reject-collab").disabled=false;
  const started=Date.now();
  setBusy(true,"STRATEGY AGENT ACTIVE");setNode(strategyNode,"active","GENERATING");connectors[0].classList.add("flowing");
  try{
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),55000);
    let response;
    try{
      response=await fetch("/api/collaboration",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({challenge}),signal:controller.signal});
    }finally{clearTimeout(timeout);}
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"The collaboration could not be completed.");
    if(!data.strategy?.text||!data.review?.text)throw new Error("The workflow returned an incomplete result.");
    setNode(strategyNode,"done","COMPLETE");connectors[0].classList.remove("flowing");
    setBusy(true,"CRITICAL REVIEW ACTIVE");setNode(reviewNode,"active","REVIEWING");connectors[1].classList.add("flowing");
    $("#strategy-title").textContent=data.strategy.title||"Business strategy proposal";
    $("#strategy-output").textContent=data.strategy.text;
    $("#review-title").textContent=data.review.title||"Critical review";
    $("#review-output").textContent=data.review.text;
    setNode(reviewNode,"done","COMPLETE");connectors[1].classList.remove("flowing");
    setNode(humanGate,"ready","YOUR DECISION");
    latestRun={
      experiment:"AI Nexus Experiment 002",
      workflow:"Sequential two-role AI collaboration",
      provider:data.provider,model:data.model,challenge,
      strategy:data.strategy,review:data.review,
      startedAt:new Date(started).toISOString(),completedAt:new Date().toISOString(),
      durationMs:Date.now()-started,humanDecision:"PENDING",
      limitation:"Two sequential role prompts using one model. No autonomous tool selection, external action or CrewAI runtime is claimed."
    };
    $("#run-metadata").textContent=`${data.provider} · ${data.model} · ${((Date.now()-started)/1000).toFixed(1)}s`;
    collabResults.classList.remove("hidden");
    setBusy(false,"WORKFLOW COMPLETE · AWAITING YOUR DECISION");
    collabResults.scrollIntoView({behavior:"smooth",block:"nearest"});
  }catch(error){
    resetPipeline();setBusy(false,"WORKFLOW INTERRUPTED");
    const message=error.name==="AbortError"?"The agents took too long to respond. Please try again.":error.message;
    $("#strategy-title").textContent="The workflow could not finish";
    $("#strategy-output").textContent=message;
    $("#review-title").textContent="No review generated";
    $("#review-output").textContent="The second stage only runs after a successful strategy response. No result or decision has been recorded.";
    collabResults.classList.remove("hidden");
  }
});
$("#download-run").addEventListener("click",()=>{
  if(!latestRun)return;
  const blob=new Blob([JSON.stringify(latestRun,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;link.download=`ai-nexus-experiment-002-${new Date().toISOString().replace(/[:.]/g,"-")}.json`;
  document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);
});

// Mobile navigation
const menuToggle=$("#menu-toggle"),mainNav=$("#main-nav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");
}));
