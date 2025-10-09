import fs from 'fs';
import path from 'path';

// Chinese to English comment mappings
const commentMappings = {
  '// 增加缩放幅度': '// Increase scale amplitude',
  '// 增加旋转幅度': '// Increase rotation amplitude', 
  '// 添加亮度变化': '// Add brightness change',
  '// 增加退出效果': '// Increase exit effect',
  '// 加快速度': '// Increase speed',
  '// 增加悬停缩放': '// Increase hover scale',
  '// 增加悬停移动': '// Increase hover movement',
  '// 增加点击效果': '// Increase click effect',
  '// 添加轻微浮动': '// Add slight floating',
  '// 添加脉冲效果': '// Add pulse effect',
  '// 添加发光效果': '// Add glow effect',
  '// 增强退出效果': '// Enhance exit effect',
  '// 增加悬停效果': '// Increase hover effect',
  '// 增强点击效果': '// Enhance click effect',
  '// 添加闪烁效果': '// Add flicker effect',
  '// 增强脉冲效果': '// Enhance pulse effect',
  '// 添加星光效果': '// Add starlight effect',
  '// 更复杂的闪烁': '// More complex flicker',
  '// 更强的脉冲': '// Stronger pulse',
  '// 增强亮度和饱和度变化': '// Enhance brightness and saturation changes',
  '// 添加轻微旋转': '// Add slight rotation',
  '// 增强悬停效果': '// Enhance hover effect',
  '// 添加闪烁': '// Add flicker',
  '// 增强脉冲': '// Enhance pulse',
  '// 添加色彩变化': '// Add color changes',
  '// 添加脉冲闪烁': '// Add pulse flicker',
  '// 添加波浪光效': '// Add wave light effect',
  '// 添加轻微摆动': '// Add slight sway',
  '// 添加脉冲': '// Add pulse',
  '// 增强翻转效果': '// Enhance flip effect',
  '// 增强视差效果': '// Enhance parallax effect',
  '// 添加轻微脉冲': '// Add slight pulse',
  '// 增强磁性效果': '// Enhance magnetic effect',
  '// 为火箭动效增加更大的点击区域，但不改变视觉尺寸': '// Add larger click area for rocket animation, but don\'t change visual size',
  '// 为烟花特效允许溢出': '// Allow overflow for firework effects',
  '{/* 火箭动效的按钮内容居中显示 */}': '{/* Rocket animation button content centered display */}'
};

function replaceChineseComments(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    for (const [chinese, english] of Object.entries(commentMappings)) {
      if (content.includes(chinese)) {
        content = content.replace(new RegExp(chinese.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), english);
        modified = true;
        console.log(`Replaced: ${chinese} -> ${english}`);
      }
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated file: ${filePath}`);
    }
    
    return modified;
  } catch (error) {
    console.error(`Error processing file ${filePath}:`, error.message);
    return false;
  }
}

// Process BackToTopButton.tsx
const filePath = path.join(__dirname, '..', 'components', 'BackToTopButton.tsx');
console.log('Processing BackToTopButton.tsx...');
replaceChineseComments(filePath);
console.log('Done!');