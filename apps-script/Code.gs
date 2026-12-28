// Deploy as a Web app (Execute as: Me, Access: Anyone). Set SHEET_ID in Project Settings > Script properties.
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents), c = d.customer || {}, items = d.items || [];
    var rules = { name: /^.{2,80}$/, phone: /^[6-9]\d{9}$/, address: /^[\s\S]{10,300}$/, city: /^.{2,60}$/, state: /^.{2,60}$/, pin: /^[1-9]\d{5}$/ };
    var okItems = items.length > 0 && items.length <= 16 && items.every(function (i) {
      return /^(Rose|Lavender|Mogra|Sandalwood) [A-Za-z]{3,10}$/.test(i.name) && i.qty >= 1 && i.qty <= 99 && i.qty % 1 === 0;
    });
    if (d.website || d.consent !== true || !okItems || !/^ARYA-\d{6}-[A-Z0-9]{1,8}$/.test(d.reference) ||
        !Object.keys(rules).every(function (k) { return rules[k].test(c[k] || ''); })) return reply({ saved: false, error: 'Invalid enquiry' });

    lock.waitLock(20000);
    var props = PropertiesService.getScriptProperties();
    var book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    var sheet = book.getSheetByName('Enquiries') || book.insertSheet('Enquiries');
    if (!sheet.getLastRow()) sheet.appendRow(['Reference', 'Submitted', 'Name', 'Phone', 'Address', 'City', 'State', 'PIN', 'Products and quantities']);
    var found = sheet.getRange('A:A').createTextFinder(d.reference).matchEntireCell(true).findNext();
    if (found) return reply({ saved: true }); // retry of a saved enquiry
    // basic abuse limit: 3 enquiries per phone number per hour
    var cache = CacheService.getScriptCache(), count = Number(cache.get(c.phone) || 0);
    if (count >= 3) return reply({ saved: false, error: 'Too many enquiries' });
    cache.put(c.phone, String(count + 1), 3600);

    var list = items.map(function (i) { return i.name + ' x ' + i.qty; }).join(', ');
    sheet.appendRow([d.reference, new Date(), safe(c.name), c.phone, safe(c.address), safe(c.city), safe(c.state), c.pin, list]);
    return reply({ saved: true });
  } catch (err) {
    console.error(err);
    return reply({ saved: false, error: 'Server error' });
  } finally {
    lock.releaseLock();
  }
}

function safe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; } // stops spreadsheet formula injection
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
