// A project record keeps its work-item type independently of its workflow state.
const catalog = [
 {type:'Requirement',group:0,prefix:'REQ',fields:['Acceptance criteria','Verification method','Rationale','Originating need or clause','Allocated subsystem','Priority']},
 {type:'Regulatory source',group:1,prefix:'SRC',fields:['Source reference','Edition or revision','Clause','Market','Applicability rationale','Applicability reviewer']},
 {type:'User research',group:1,prefix:'OBS',fields:['Source reference','Study date','User population','Use environment','Observation','Interpretation']},
 {type:'Design output',group:2,prefix:'DES',fields:['Specification reference','Design revision','Allocated component','Interface dependencies','Review notes']},
 {type:'Module',group:2,prefix:'MOD',fields:['Component owner','Design reference','Module version','Interfaces']},
 {type:'Code revision',group:2,prefix:'IMP',fields:['Repository','Commit reference','Build identifier','Component','Peer review reference','CI evidence']},
 {type:'Risk control',group:3,prefix:'RSK',fields:['Hazard','Sequence of events','Hazardous situation','Potential harm','Initial risk evaluation','Control measure','Control implementation evidence','Control effectiveness evidence','Residual risk evaluation','Risk acceptance rationale']},
 {type:'Test case',group:4,prefix:'TC',fields:['Protocol revision','Verification method','Preconditions','Test environment','Test procedure','Expected result','Acceptance criteria']},
 {type:'Test suite',group:4,prefix:'SUITE',fields:['Scope','Target build','Entry criteria','Exit criteria']},
 {type:'Test run',group:4,prefix:'RUN',fields:['Protocol revision executed','Build under test','Equipment and configuration','Execution date','Executed by','Actual result','Evidence reference','Deviation or defect reference']},
 {type:'Validation',group:4,prefix:'VAL',fields:['Intended users','Use scenario','Use environment','Device configuration','Protocol reference','Validation criteria','Observed outcome','Conclusion and evidence']},
 {type:'Change request',group:5,prefix:'CHG',fields:['Reason for change','Affected baseline','Proposed change','Impact on risk and regulatory submissions','Verification and validation plan','Implementation evidence','Decision and rationale']},
 {type:'Release review',group:5,prefix:'REL',fields:['Release candidate','Configuration baseline','Scope and markets','Verification and validation summary','Open anomalies and rationale','Residual risk review','Release decision','Decision date']},
 {type:'Defect',group:6,prefix:'DEF',fields:['Detection phase','Affected version and environment','Steps to reproduce','Expected behavior','Observed behavior','Severity and safety impact','Priority','Investigation and cause','Fix revision','Retest evidence']},
 {type:'Nonconformance (NC)',group:6,prefix:'NC',fields:['Detection date','Detection source','Unmet requirement or procedure','Objective evidence','Affected product or process','Lot, quantity and extent','Containment','Disposition and authorization','Correction evidence','CAPA decision and rationale']},
 {type:'CAPA',group:6,prefix:'CAPA',fields:['Action category','Trigger and scope','Immediate correction','Root cause and supporting evidence','Action plan and owners','Target date','Implementation evidence','Effectiveness criteria','Effectiveness review date','Effectiveness result and evidence','Closure decision and reviewer']},
 {type:'Complaint',group:7,prefix:'CMP',fields:['Date received','Event date','Market','Reporter contact reference','Device model and UDI','Lot, serial or software version','Event narrative','Patient or user outcome','Investigation or rationale','Reportability assessment reference','Actions taken','Response and closure']},
 {type:'Surveillance signal',group:7,prefix:'SIG',fields:['Data sources','Device population','Observation period','Event count','Exposure denominator','Baseline and alert threshold','Trend evaluation','Risk impact','Escalation decision']},
 {type:'Reportability assessment',group:7,prefix:'VIG',fields:['Awareness date','Market and authority','Applicable reporting rule','Event classification','Decision and rationale','Decision reviewer','Reporting deadline','Submission date','Submission reference','Follow-up status']},
 {type:'Field action',group:7,prefix:'FA',fields:['Reason and health risk','Affected devices and lots','Markets and distribution scope','Action strategy','Notification date','Communication reference','Recovery or reconciliation','Effectiveness check','Closure decision']}
];
function definitionFor(record){
 if(record[4]===0)return catalog[0];
 return catalog.find(d=>d.type===record[2]) || catalog.find(d=>d.group===record[4]);
}
