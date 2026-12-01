// Starter Apps Script. Create a private Drive folder and store its ID in Script Properties as DATA_FOLDER_ID.
// Use ScriptLock around read-modify-write operations. This is a small-store bridge, not a transactional DB.
function doGet(e){return json_({ok:false,error:'Configure authenticated actions before use.'});}
function doPost(e){return json_({ok:false,error:'Configure request authentication, schema validation and action handlers.'});}
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
function withStoreLock_(fn){var lock=LockService.getScriptLock();lock.waitLock(10000);try{return fn();}finally{lock.releaseLock();}}
