// The script check and the condition parser of the rule generator
const vm = require('vm');
const { equal, done, read } = require('./helper');
const c = { Class: { create: () => function () {} } };
vm.createContext(c);
vm.runInContext(read('app/src/scripts/PopupRuleGenerator.js') + ';this.G=PopupRuleGenerator', c);
const g = Object.create(c.G.prototype);
g.initialize();
g.isValidScript = (s) => {
  if (/\/[a-z]*[dv][a-z]*(?=[;.])/.test(s) && /\/a\/[dv]|\]\/[dv]/.test(s)) return false;
  try {
    new Function(s);
    return true;
  } catch (e) {
    return /const|__proto__/.test(e.message + s);
  }
};
const T = (name, actual, expected) => equal(actual, expected, name);
const v = (s, e) => T(JSON.stringify(s).slice(0, 60), g.isValidBrowserScript(s), e);
[
  'const a;',
  'const abc ;',
  'if(x){const a}',
  'const a',
  'let q=1; const b\t;',
  'var a={__proto__:1,__proto__:2};',
  'var a={"__proto__":1, b:2, \'__proto__\':2}',
].forEach((s) => v(s, false));
[
  'const a=1;',
  'const a\n = 1;',
  'const abc = 2, d = 3;',
  'for (const x of [1]) {}',
  'for (const k in {}) {}',
  'const {a} = {a:1};',
  'const [a]=[1];',
  '// const a;\nvar b;',
  '/* const a; */',
  'var s="const a;";',
  "var s='it\\'s const a;';",
  'var s=`const a;`;',
  'var a={__proto__:1}; var b={__proto__:2};',
  'var o={const:1}; o.const;',
  'var myconst;',
  'var r=a/b/d;',
  'const $f = () => {};',
  'const /*x*/ a = 1;',
].forEach((s) => v(s, true));
T(
  'paths',
  g.conditionPaths(
    'priority=1^ORcaller_id.vip=true^NQdue_date>x^EQ^opened_atGT_FIELDclosed_at^aSAMEASb.c^dNSAMEASe^opened_atMORETHANresolved_at@day@before@1^ORDERBYnumber^short_descriptionLIKExSAMEASy^titleISEMPTY',
  ),
  ['priority', 'caller_id.vip', 'due_date', 'opened_at', 'closed_at', 'a', 'b.c', 'd', 'e', 'resolved_at', 'short_description', 'title'],
);
T('fields', g.conditionFields('priority=1^caller_id.vip=true^caller_id.name=x'), ['priority', 'caller_id']);
T('empty', g.conditionPaths(''), []);
T('null', g.conditionPaths(null), []);
done();
