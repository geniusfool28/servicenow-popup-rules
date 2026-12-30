// Scope: global. A catalog item of our own, so that no existing item has to be changed.
var item = new GlideRecord('sc_cat_item');
item.initialize();
item.setValue('name', PREFIX + 'item');
item.setValue('sc_catalogs', 'e0d08b13c3330100c8b837659bba8fb4'); // Service Catalog
var category = new GlideRecord('sc_category');
category.addEncodedQuery('active=true^sc_catalog=e0d08b13c3330100c8b837659bba8fb4^parentISEMPTY');
category.setLimit(1);
category.query();
if (category.next()) { item.setValue('category', category.getUniqueValue()); }
item.setValue('active', true);
item.setValue('availability', 'on_desktop');
item.setValue('state', 'published');
var itemId = String(item.insert() || '');
ok('catalog item created', !!itemId);
give({ item: itemId });
