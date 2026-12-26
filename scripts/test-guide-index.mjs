// guide-index 单元自测：验证 hasGuideContent / countGuideHeads 的判定口径
import { countGuideHeads, hasGuideContent, GUIDE_HEADS } from '../src/utils/guide-index.ts';

let fail = 0;
function eq(name, got, want) {
	const ok = got === want;
	if (!ok) fail++;
	console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  got=${got} want=${want}`}`);
}

const h = (text) => ({ _type: 'block', style: 'h3', children: [{ _type: 'span', text, marks: [] }] });
const p = (text) => ({ _type: 'block', style: 'normal', children: [{ _type: 'span', text, marks: [] }] });

// 1. v2 完整五节 → 有解读
eq('v2 五节全在 → true', hasGuideContent([
	h('一、项目定位'), h('二、核心能力分层'), h('三、安装方式'), h('四、兼容性与前置条件'), h('五、已知限制'),
]), true);

// 2. v2 只有一节 → 无解读（单节可能是巧合措辞）
eq('v2 仅一节 → false', hasGuideContent([h('一、项目定位'), p('正文')]), false);

// 3. v1 三段式 → 有解读
eq('v1 三段全在 → true', hasGuideContent([h('它是干什么的'), h('核心功能'), h('怎么用它')]), true);

// 4. v1 只有两节 → 有解读（≥2 即可）
eq('v1 两节 → true', hasGuideContent([h('它是干什么的'), h('核心功能')]), true);

// 5. 正文里提到标题词但不作为标题 → 不算
eq('正文提到「核心功能」但无标题 → false', hasGuideContent([
	p('这是核心功能'), p('另一段'), h('其它标题'),
]), false);

// 6. 空内容
eq('空数组 → false', hasGuideContent([]), false);
eq('null → false', hasGuideContent(null), false);
eq('非数组 → false', hasGuideContent('字符串'), false);

// 7. 标题分散在多个 heading 块（生产真实结构）
eq('v2 标题被其它小节打断仍判定 → true', hasGuideContent([
	h('一、项目定位'), h('二、核心能力分层'), h('或从 GitHub 安装'), h('三、安装方式'), h('四、兼容性与前置条件'),
]), true);

// 8. countGuideHeads 去重计数（同一标题出现两次只算一次）
eq('重复标题只计一次 → 1', countGuideHeads([h('它是干什么的'), h('它是干什么的')]), 1);

// 9. h2 也算标题
eq('style=h2 计入 → true', hasGuideContent([
	{ _type: 'block', style: 'h2', children: [{ _type: 'span', text: '一、项目定位' }] },
	{ _type: 'block', style: 'h2', children: [{ _type: 'span', text: '二、核心能力分层' }] },
]), true);

// 10. 标题数组常量完整
eq('GUIDE_HEADS 长度 = 8', GUIDE_HEADS.length, 8);

console.log(fail ? `\nFAILED: ${fail}` : '\nALL PASS');
process.exit(fail ? 1 : 0);
