// ─────────────────────────────────────────────────────────────
// data.js — 所有静态数据
// 每个数据块独立导出，方便按需引入
// ─────────────────────────────────────────────────────────────
import { C } from "./theme";

// ── 1. 训练目标 ───────────────────────────────────────────────
export const GOALS = [
  { id:"hypertrophy", cn:"肌肥大训练", tag:"STRENGTH",   color:C.teal,   glow:C.tealGlow,
    sub:"系统性超负荷，增加肌肉横截面积与力量密度" },
  { id:"fatloss",     cn:"减脂塑形",   tag:"METABOLIC",  color:C.green,  glow:C.greenGlow,
    sub:"最大化脂肪氧化效率，同步保护瘦体重" },
  { id:"weightloss",  cn:"综合减重",   tag:"WELLNESS",   color:C.amber,  glow:C.amberGlow,
    sub:"以内分泌调节为核心，重塑代谢表型与身体组成" },
  { id:"performance", cn:"运动表现",   tag:"PERFORMANCE",color:C.coral,  glow:C.coralGlow,
    sub:"神经激活 × 爆发力转化，突破竞技上限" },
  { id:"rehab",       cn:"康复运动",   tag:"REHAB",      color:C.blue,   glow:C.blueGlow,
    sub:"解读影像与体测数据，制定分阶段精准康复方案" },
  { id:"neuro",       cn:"神经系统重塑",tag:"NEUROSCIENCE",color:C.purple,glow:C.purpleGlow,
    sub:"脑科学驱动，改善动作模式、平衡与本体感觉" },
];

// ── 2. 首页可点击特性标签 — 附带详细解释 ─────────────────────
export const FEATURES = [
  {
    id:"neuroplasticity", label:"神经可塑性训练",
    color:C.purple, glow:C.purpleGlow,
    headline:"大脑是最可塑的肌肉",
    what:"神经可塑性是指大脑根据经验重新组织神经连接的能力。每次你练习一个动作，大脑皮质中负责控制该肌肉群的区域会产生更多、更强的突触连接。",
    why:"传统健身只关注肌肉的物理变化，而忽视了动作技能的神经层面。一个动作做不好，往往不是肌肉不够强，而是大脑-肌肉的通讯链路不够高效。",
    practice:"NeuroFit的每个训练计划都包含：① 动作质量优先于负重 ② 慢速离心阶段强化神经映射 ③ 多平面、变化条件下重复，促进运动皮质重组",
    whoFor:"所有人，尤其是：运动损伤后恢复期、技术动作卡瓶颈、慢性疼痛患者（痛觉本身是神经现象）",
    suggestedGoal:"neuro",
  },
  {
    id:"fascia", label:"筋膜系统协调",
    color:C.amber, glow:C.amberGlow,
    headline:"你的身体是一张立体网，不是零件组合",
    what:"筋膜是包裹所有肌肉、骨骼、脏器的结缔组织网络。最新研究显示它密布机械感受器和痛觉感受器，是全身张力传导的关键媒介。",
    why:"膝盖痛的根源可能在臀部；肩膀痛的根源可能在胸椎。孤立部位训练常常治标不治本。筋膜链视角让我们能找到真正的问题来源。",
    practice:"泡沫轴松解、动态热身、呼吸模式矫正——这些在NeuroFit方案中不是'可选'的，而是每次训练的必要前置",
    whoFor:"有慢性肌肉紧绷、反复在同一部位受伤、久坐族肩颈腰背问题",
    suggestedGoal:"rehab",
  },
  {
    id:"kinesiophobia", label:"运动恐惧干预",
    color:C.coral, glow:C.coralGlow,
    headline:"恐惧疼痛，比疼痛本身更让你残废",
    what:"运动恐惧（Kinesiophobia）是指因害怕运动会造成伤害或加重疼痛，而产生的回避行为。研究显示它是慢性疼痛患者康复最大的障碍之一。",
    why:"大脑学会了'这个动作=危险'的模式后，会在没有实际组织损伤的情况下产生疼痛信号。这不是你'想象'的——这是真实的神经信号，但可以被重塑。",
    practice:"NeuroFit采用渐进式暴露疗法：从低负荷、安全的动作开始，配合每日反馈，逐步帮助大脑更新对该动作的安全评估",
    whoFor:"手术或受伤后对某类动作有回避、慢性腰痛患者、心理上对健身有抵触",
    suggestedGoal:"rehab",
  },
  {
    id:"cns", label:"CNS恢复监控",
    color:C.teal, glow:C.tealGlow,
    headline:"中枢神经系统的疲劳，比肌肉疲劳更隐蔽",
    what:"中枢神经系统（CNS）协调全身的运动输出。高强度训练不仅消耗肌糖原，也会消耗神经递质，导致运动表现下降、协调性变差、容易受伤。",
    why:"很多人'明明休息了，却越练越弱'，往往是CNS过度疲劳的表现。它无法通过感受肌肉酸胀来判断，需要系统化的监控指标。",
    practice:"NeuroFit通过每日训练反馈、主观感受评分、睡眠质量联动，动态调整训练量，确保在CNS就绪时训练，在需要恢复时休息",
    whoFor:"高频训练者、平台期停滞者、常感疲惫但睡眠足够的人",
    suggestedGoal:"performance",
  },
  {
    id:"aiimaging", label:"AI影像解读",
    color:C.blue, glow:C.blueGlow,
    headline:"你的CT报告不该只被医生看一眼",
    what:"上传X光、CT、MRI影像后，AI会识别关节间隙异常、骨赘形成、椎间盘膨出方向等信息，并将其转化为训练禁忌和动作修改建议。",
    why:"很多人有影像学诊断报告，却不知道这意味着哪些动作应该避免、哪些动作可以安全进行。AI影像解读让这些报告真正服务于你的日常训练。",
    practice:"上传影像后，方案中的高风险动作会自动被替换，并附上具体原因和替代方案",
    whoFor:"有骨关节炎、椎间盘突出、韧带损伤影像记录、术后康复的用户",
    suggestedGoal:"rehab",
  },
  {
    id:"adaptive", label:"动态方案更新",
    color:C.teal, glow:C.tealGlow,
    headline:"你的身体在变，你的方案也应该跟着变",
    what:"每4周，AI会综合你的训练日志、主观感受评分、身体数据变化，生成下一阶段的优化方案。不是套模板，而是真正基于你的数据。",
    why:"静态计划最大的问题是没有反馈回路。身体适应后强度不调整=停滞；身体未恢复时强度不降低=受伤。",
    practice:"每次训练结束后的2分钟反馈 + 每周自测 + 每月方案重生成",
    whoFor:"所有用户，尤其是长期训练无进展、反复受伤的用户",
    suggestedGoal:null,
  },
  {
    id:"proprioception", label:"本体感觉重建",
    color:C.blue, glow:C.blueGlow,
    headline:"知道自己身体在哪，是所有运动的基础",
    what:"本体感觉是大脑感知关节位置、肌肉张力、身体在空间中姿态的能力。受伤后关节周围的感受器会受损，这是为什么受伤后容易'再次受伤同一部位'。",
    why:"重量训练恢复了肌肉力量，却无法自动恢复本体感觉。缺失的本体感觉 = 关节的'盲区' = 受伤的高风险时刻。",
    practice:"单腿平衡、闭眼训练、不稳定面训练、双重任务训练——这些在NeuroFit中专门被安排在力量训练之后",
    whoFor:"踝关节扭伤、膝关节韧带损伤后、长期久坐导致腰椎本体感觉退化",
    suggestedGoal:"rehab",
  },
  {
    id:"sleep", label:"睡眠-恢复联动",
    color:C.purple, glow:C.purpleGlow,
    headline:"睡眠是你最强的恢复工具",
    what:"深度睡眠阶段（NREM3）是生长激素分泌的主要窗口，也是肌肉蛋白质合成、神经连接巩固的关键时段。",
    why:"你在健身房破坏肌肉，在厨房补充营养，在床上重建肌肉。少了最后一步，前两步的效果减半。慢性睡眠不足还会升高皮质醇，直接抑制合成代谢。",
    practice:"NeuroFit方案会根据你的睡眠反馈调整次日训练强度，并在每日建议中包含改善睡眠质量的具体措施",
    whoFor:"睡眠质量差的人、过度训练导致失眠者、减脂平台期停滞者（皮质醇过高是常见原因）",
    suggestedGoal:"weightloss",
  },
];

// ── 3. 动作库 — 包含完整描述、激活提示、注意事项 ─────────────
export const EXERCISES = {
  // ── 康复动作 ──────────────────────────────────────────────
  dead_bug: {
    id:"dead_bug", name:"死虫式", nameEn:"Dead Bug",
    sets:3, reps:"8次/侧", difficulty:2, phase:[1,2],
    targetMuscles:["腹横肌（深层核心）","多裂肌","髂腰肌"],
    description:"仰卧于垫上，双臂垂直伸向天花板，双膝弯曲90°悬空（小腿平行地面）。保持核心收紧、腰椎紧贴地面，缓慢将右臂向头顶降落、同时左腿向前伸直，悬停2秒，回位。对侧重复。全程正常呼吸，不要憋气。",
    activationCue:"正确时你会感受到：下腹部深处有一种'扎实'的支撑感，好像有东西在托住你的腰部。腰背部应该感觉不到压力。",
    commonMistakes:["腰椎离地拱起——这代表腹横肌脱激活","屏气完成——腹内压会代偿，失去训练目的","手脚落地速度过快——去除了离心阶段的神经训练价值"],
    painWarning:"如感到腰部酸紧或夹紧感，请立即停止。这通常意味着腰方肌在代偿——缩小动作幅度，或先只练单手/单腿版本。",
    purpose:"重建腰椎稳定性的神经控制基础。在不需要屏气的情况下，训练深层核心在四肢运动时自动维持脊柱中立位。",
    videoQuery:"死虫式 核心稳定 教学",
    goalTypes:["rehab","hypertrophy"],
  },
  clamshell: {
    id:"clamshell", name:"蚌式运动", nameEn:"Clamshell",
    sets:3, reps:"15次/侧", difficulty:1, phase:[1,2],
    targetMuscles:["臀中肌","臀小肌","梨状肌"],
    description:"侧卧于垫上，髋关节弯曲约45°，膝关节弯曲约90°，双脚并拢。保持骨盆稳定不旋转，将上方膝盖向天花板方向打开，像蚌壳张开一样。顶点停留1秒感受臀部外侧收缩，缓慢回位。",
    activationCue:"正确时你会感受到：臀部外侧（裤子口袋处）有明显的灼烧感或肌肉挤压感。如果感受在大腿外侧或腰部，说明在用错肌肉。",
    commonMistakes:["骨盆跟着旋转——失去臀中肌的孤立训练效果","幅度过大借助腰部——常见于臀中肌极弱的人","过快——快速动作会被髋屈肌群代偿"],
    painWarning:"膝关节内侧疼痛通常是姿势问题；腹股沟疼痛需要停止并咨询医生，可能是髋关节问题。",
    purpose:"激活并强化臀中肌——膝关节外翻（内扣）、髂胫束综合征、下背痛的根本原因之一。是下肢康复的必要起点。",
    videoQuery:"蚌式运动 臀中肌激活 教学",
    goalTypes:["rehab"],
  },
  bird_dog: {
    id:"bird_dog", name:"鸟狗式", nameEn:"Bird Dog",
    sets:3, reps:"8次/侧", difficulty:2, phase:[1,2,3],
    targetMuscles:["多裂肌","腹横肌","臀大肌","竖脊肌"],
    description:"四点跪姿（手腕在肩膀正下方，膝盖在髋部正下方）。收紧核心，保持脊柱中立，同时向前延伸右臂和向后延伸左腿，使它们与躯干形成一条直线。停留3秒，缓慢回位后换侧。",
    activationCue:"想象你的背部有一杯水——整个动作过程中这杯水不能洒出来。臀部应感受到后方腿的臀大肌收紧，腹部应感受到支撑感。",
    commonMistakes:["腰椎过度伸展（翘屁股）——放低腿部高度到与躯干齐平","躯干旋转——骨盆和肩膀必须始终面向地面","快速甩动四肢——失去稳定肌群的训练价值"],
    painWarning:"腕部疼痛可改用拳头支撑；腰部疼痛通常意味着核心没有充分激活，先缩小动作幅度。",
    purpose:"同步训练脊柱稳定肌群和髋伸肌群，建立'动态稳定性'——在四肢运动时脊柱保持中立的核心能力。",
    videoQuery:"鸟狗式 脊柱稳定 动作教学",
    goalTypes:["rehab","hypertrophy"],
  },
  wall_angel: {
    id:"wall_angel", name:"靠墙天使", nameEn:"Wall Angel",
    sets:3, reps:"10次", difficulty:3, phase:[1,2],
    targetMuscles:["斜方肌中下束","菱形肌","前锯肌","肩袖肌群"],
    description:"站立背靠墙，脚跟离墙约30cm。后脑勺、上背、臀部贴墙。手肘弯曲90°、手背贴墙，从肩高举到头顶（如同举手投降状）。全程保持背部和手臂贴墙，缓慢上下滑动。",
    activationCue:"正确时肩胛骨会有'向中间挤'的感觉，上背肌群有轻度灼热感。手臂离墙或腰椎离墙是常见代偿。",
    commonMistakes:["腰椎拱起（离墙）——腰椎过度前凸是胸椎和肩袖无力的代偿","耸肩——上斜方肌占主导，失去中下斜方肌训练","用力推墙——应该是滑动，不是推"],
    painWarning:"肩部疼痛（尤其举臂弧度中）需要停止，可能是肩袖撞击。先做无痛范围内的小幅度版本。",
    purpose:"矫正圆肩驼背姿态，激活长期被抑制的肩胛骨稳定肌群。是肩颈疼痛康复的核心动作。",
    videoQuery:"靠墙天使 肩关节活动度 教学",
    goalTypes:["rehab"],
  },
  isometric_hold: {
    id:"isometric_hold", name:"等长收缩训练", nameEn:"Isometric Hold",
    sets:3, reps:"45秒", difficulty:2, phase:[1,2],
    targetMuscles:["根据具体部位而定"],
    description:"在关节的安全角度，保持特定姿势不动，让肌肉在不改变长度的情况下持续发力。例如：靠墙半蹲（股四头肌等长）、平板支撑（核心等长）、靠墙单腿站立（臀中肌等长）。",
    activationCue:"肌肉会有持续的灼烧感或颤抖感——这是正常的，代表肌肉在高效工作。全程正常呼吸，不要憋气。",
    commonMistakes:["憋气——大幅升高血压，对心血管不友好","持续时间过长（>60s疲劳代偿）——宁可增加组数而非延长时间"],
    painWarning:"等长收缩是康复早期最安全的训练方式，因为没有动态剪切力。但如果关节内有疼痛（而非肌肉酸烧），立即停止。",
    purpose:"在无法安全进行动态训练时，维持神经募集能力和肌肉张力。肌腱炎康复早期的首选训练方式（研究表明对止痛有效）。",
    videoQuery:"等长收缩训练 康复 肌腱炎",
    goalTypes:["rehab"],
  },
  diaphragm_breathing: {
    id:"diaphragm_breathing", name:"横膈膜呼吸训练", nameEn:"Diaphragmatic Breathing",
    sets:1, reps:"10次深呼吸", difficulty:1, phase:[1,2,3],
    targetMuscles:["横膈膜","腹横肌","骨盆底肌"],
    description:"仰卧屈膝，一手放胸口，一手放腹部。用鼻子缓慢吸气4秒——腹部那只手应该升起，胸口那只手几乎不动。用嘴缓慢呼气6秒，感受腹部下降，腰椎微微贴向地面。",
    activationCue:"吸气时腹部360°膨胀（前方、两侧和后方都有扩张感）。如果只感受到胸部上升，说明在用胸式呼吸——这是慢性疼痛的常见诱因。",
    commonMistakes:["强迫腹部鼓起（腹部弹出而非扩张）","呼气不完全——不完全呼气会让横膈膜无法充分复位"],
    painWarning:"如出现头晕，立即停止并改为正常呼吸。过度换气所致，放慢节奏即可。",
    purpose:"重设自主神经系统，激活副交感神经（'休息与消化'模式），降低皮质醇。同时重建横膈膜与腹横肌的协调——这是所有核心训练的前置条件。",
    videoQuery:"横膈膜呼吸 腹式呼吸 训练教学",
    goalTypes:["rehab","neuro","all"],
  },
  // ── 肌肥大动作 ──────────────────────────────────────────────
  barbell_squat: {
    id:"barbell_squat", name:"杠铃背蹲", nameEn:"Barbell Back Squat",
    sets:4, reps:"6次 @RPE8", difficulty:4, phase:[2,3],
    targetMuscles:["股四头肌","臀大肌","腘绳肌","核心稳定肌群"],
    description:"杠铃置于斜方肌中下部，双脚与肩同宽，脚尖略微外展。深呼吸后屏气创造腹内压，髋膝同时弯曲向下，保持膝盖追脚尖方向，膝关节不内扣。蹲至大腿平行或以下，通过脚跟发力站起。",
    activationCue:"站起阶段应感受到臀部和大腿前侧同时发力，类似'用脚跟把地板向后蹬'的感觉。如果只感受到大腿前侧，说明臀部激活不足。",
    commonMistakes:["膝盖内扣（膝外翻）——臀中肌弱的表现，先加强蚌式训练","早晨（臀部先起，躯干前倾）——核心强度或踝关节灵活性不足","过浅——超过平行是安全的，不会伤膝关节"],
    painWarning:"膝盖内侧疼痛：停止，检查膝盖是否内扣。腰部深层疼痛：减重，检查腰椎是否圆背。关节弹响（无痛）通常无害；弹响+疼痛需就医。",
    purpose:"复合动作之王——最大化下肢肌肥大，同时训练整体协调和核心稳定性。与孤立动作相比，对睾酮和生长激素分泌的刺激更显著。",
    videoQuery:"杠铃深蹲 正确动作 教学",
    goalTypes:["hypertrophy","performance"],
  },
  bench_press: {
    id:"bench_press", name:"杠铃卧推", nameEn:"Barbell Bench Press",
    sets:4, reps:"8次 @RPE8", difficulty:3, phase:[2,3],
    targetMuscles:["胸大肌","三角肌前束","肱三头肌"],
    description:"仰卧于卧推凳，眼睛在杠铃正下方，双手握距略宽于肩。肩胛骨向后收拢并下沉（'将肩胛骨塞进后背口袋'），腰椎自然拱起（非过度）。吸气放杠至胸口，停顿半秒，爆发上推，肘关节不完全锁死保持张力。",
    activationCue:"下放时应感受到胸肌被拉伸，上推时想象'双手把地板向两侧推开'——这个意象能提升胸肌激活率约20%。",
    commonMistakes:["肩胛骨无法稳定（肩部耸起）——极易导致肩袖撞击","肘关节外展90°——将肘角控制在45-75°以保护肩关节","弹起——失去底部最大拉伸带来的肌肥大刺激"],
    painWarning:"肩峰（肩膀最高点）疼痛：检查肘角，并考虑改用哑铃卧推减少肩关节压力。锁骨下疼痛：可能是AC关节问题，需就医。",
    purpose:"上肢推力模式的核心动作，同时训练肩关节稳定性和胸肌肌肥大。",
    videoQuery:"杠铃卧推 动作教学 保护肩关节",
    goalTypes:["hypertrophy","performance"],
  },
  pull_up: {
    id:"pull_up", name:"引体向上", nameEn:"Pull Up",
    sets:4, reps:"8次", difficulty:4, phase:[2,3],
    targetMuscles:["背阔肌","大圆肌","二头肌","肩袖后束"],
    description:"双手正握单杠（略宽于肩），手臂完全伸展悬挂。肩胛骨下沉（远离耳朵），然后用'把肘关节拉向腰部'的意象启动，而不是'把身体往上拉'。直到下巴过杠，缓慢降回完全伸展。",
    activationCue:"正确激活时背部（腋下两侧）会有明显的'挤压'感，而非主要感受手臂发力。如果手臂疲劳快于背部，说明背阔肌激活不足。",
    commonMistakes:["耸肩启动（肩胛骨上提）——极易导致肩袖撞击","半程——只有完全伸展到完全收缩才能最大化肌肥大","过度摆荡借力——增加受伤风险，减少背部训练效果"],
    painWarning:"肘关节内侧疼痛（高尔夫球肘）：减少每周频率，检查握力是否过于紧张。肩峰疼痛：先强化肩袖（面拉），再进行引体向上。",
    purpose:"上肢拉力模式的最佳动作，能最大幅度激活背阔肌，同时训练核心控制和肩胛骨动态稳定。",
    videoQuery:"引体向上 正确发力 背部激活 教学",
    goalTypes:["hypertrophy","performance"],
  },
  face_pull: {
    id:"face_pull", name:"绳索面拉", nameEn:"Face Pull",
    sets:3, reps:"15次", difficulty:2, phase:[1,2,3],
    targetMuscles:["三角肌后束","冈下肌","小圆肌（肩袖）","菱形肌"],
    description:"绳索设置在眼睛高度，双手握绳索把手（正握或旋转握），向后拉至绳索末端到达耳朵两侧，肘关节始终保持高于肩部。顶点时前臂应指向天花板，停留1秒，缓慢回位。",
    activationCue:"肩后侧（腋窝后方）有明显的挤压感。如果只感受到肩膀上方，说明用了上斜方肌代偿——降低重量，放慢速度。",
    commonMistakes:["绳索位置过低（导致肩内旋而非外旋）","重量过大导致肩膀内缩","速度过快——面拉是精细动作，需要慢速控制"],
    painWarning:"肩部弹响：通常是肩袖肌群在移动，多数情况无害；加痛感则需就医。",
    purpose:"对抗日常生活中的肩内旋姿态，直接强化肩袖后束——预防肩袖损伤最有效的单一动作之一。建议每次推力训练后都做。",
    videoQuery:"绳索面拉 三角肌后束 肩袖 教学",
    goalTypes:["hypertrophy","rehab"],
  },
};

// ── 4. 补剂与营养建议 — 按目标分类 ────────────────────────────
export const SUPPLEMENTS = {
  rehab: [
    { name:"胶原蛋白肽", dose:"10-15g", timing:"训练前30分钟，配合维C", benefit:"加速韧带和肌腱胶原纤维合成，减少修复时间", note:"训练前服用比训练后效果更好（纳入肌腱血流高峰期）", type:"supplement" },
    { name:"Omega-3 鱼油", dose:"2-4g EPA+DHA", timing:"随餐服用", benefit:"抗炎，降低炎症因子（IL-6, TNF-α），加速急性炎症消退", note:"选择EPA含量较高的产品；素食者可选择藻油", type:"supplement" },
    { name:"维生素D3 + K2", dose:"2000-5000 IU D3 + 100μg K2", timing:"随含脂肪餐食服用", benefit:"骨密度维护、肌肉功能调节、免疫调节", note:"建议先检测血液25(OH)D水平，目标40-60 ng/mL", type:"supplement" },
    { name:"镁（甘氨酸镁）", dose:"300-400mg", timing:"睡前1小时", benefit:"改善睡眠质量、肌肉放松、减少肌肉痉挛", note:"氧化镁吸收率低，优先选甘氨酸镁或苹果酸镁", type:"supplement" },
    { name:"冰敷 / 热敷", dose:"冰：急性期15-20min；热：慢性期15-20min", timing:"训练后或疼痛发作时", benefit:"冰：急性炎症期减少肿胀；热：慢性期促进血流和组织放松", note:"受伤48小时内用冰；超过48小时可酌情用热", type:"external" },
    { name:"外用芸香苷凝胶（消肿止痛）", dose:"薄层涂抹患处", timing:"晨起和睡前", benefit:"局部消炎止痛，可用于肌腱炎和关节肿胀", note:"仅限皮肤完整处使用；如皮肤红肿过敏立即停用", type:"external" },
  ],
  hypertrophy: [
    { name:"肌酸一水化物", dose:"3-5g", timing:"每日任意时间，餐后服用减少肠胃刺激", benefit:"增加磷酸肌酸储备，提升大重量组最后几次的爆发力，促进肌肉细胞超量水合", note:"无需冲击期；长期服用安全性极高，是证据最强的合法增肌补剂", type:"supplement" },
    { name:"乳清蛋白", dose:"25-40g", timing:"训练后2小时内，或作为日常蛋白质来源补充", benefit:"快速补充亮氨酸，最大化训练后肌肉蛋白质合成（MPS）", note:"总蛋白摄入量（食物+补剂）目标：体重×1.6-2.2g/kg", type:"supplement" },
    { name:"维生素D3", dose:"2000 IU", timing:"随餐", benefit:"睾酮水平维护、肌肉力量输出、钙吸收", note:"80%的中国室内工作者维生素D不足", type:"supplement" },
    { name:"镁（甘氨酸镁）", dose:"300mg", timing:"睡前", benefit:"深度睡眠质量改善，生长激素分泌优化", note:"睡眠质量是肌肥大最被忽视的变量", type:"supplement" },
  ],
  fatloss: [
    { name:"L-肉碱（酒石酸L-肉碱）", dose:"1-2g", timing:"训练前30-60分钟", benefit:"协助将脂肪酸转运进入线粒体氧化供能，可提升脂肪利用率", note:"单独使用效果有限，配合有氧运动效果放大", type:"supplement" },
    { name:"Omega-3 鱼油", dose:"2-3g EPA+DHA", timing:"随餐", benefit:"改善胰岛素敏感性，降低甘油三酯，抗炎促进脂肪代谢", note:"减脂期的全能选手，同时保护肌肉", type:"supplement" },
    { name:"绿茶提取物（EGCG）", dose:"400-500mg", timing:"餐前", benefit:"轻度提升静息代谢率，增强脂肪氧化，抗氧化", note:"含少量咖啡因；下午4点后避免服用以免影响睡眠", type:"supplement" },
  ],
  performance: [
    { name:"肌酸一水化物", dose:"5g", timing:"每日，无需特定时间", benefit:"提升短时高强度输出，改善爆发力和冲刺能力", note:"力量和爆发力运动员最核心的表现补剂", type:"supplement" },
    { name:"Beta-丙氨酸", dose:"3.2-6.4g", timing:"每日分次服用减少刺痛感", benefit:"提升肌肉酸中和能力（提升肌肽水平），延迟疲劳", note:"可能出现皮肤刺痛感（paresthesia），无害但敏感者可减量", type:"supplement" },
    { name:"柠檬酸瓜氨酸", dose:"6-8g", timing:"训练前45分钟", benefit:"提升一氧化氮水平，改善血流和训练时肌肉泵感，降低肌肉酸痛", note:"比精氨酸吸收率更高；高血压患者咨询医生后使用", type:"supplement" },
  ],
  neuro: [
    { name:"Omega-3 DHA", dose:"1-2g DHA", timing:"随餐", benefit:"DHA是神经元细胞膜的主要成分，维护神经传导速度和突触可塑性", note:"优先选择DHA含量高的鱼油；素食者选藻油", type:"supplement" },
    { name:"镁（甘氨酸镁）", dose:"300-400mg", timing:"睡前", benefit:"NMDA受体的协同因子，支持突触可塑性和学习记忆", note:"甘氨酸本身也有镇静效果，有助改善睡眠结构", type:"supplement" },
    { name:"维生素B群（含B12）", dose:"每日复合B族", timing:"早餐时服用", benefit:"神经鞘磷脂合成，神经冲动传导，神经递质前体", note:"素食者尤其需要单独补充B12", type:"supplement" },
  ],
  weightloss: [
    { name:"Omega-3 鱼油", dose:"2-3g EPA+DHA", timing:"随餐", benefit:"改善胰岛素敏感性，降低慢性炎症（肥胖的根本驱动之一）", type:"supplement" },
    { name:"益生菌（多菌株）", dose:"100-300亿CFU", timing:"餐后", benefit:"改善肠道菌群，提升GLP-1分泌，改善胰岛素敏感性，降低食欲激素", note:"不同菌株效果差异大；建议选含乳双歧杆菌和鼠李糖乳杆菌的产品", type:"supplement" },
    { name:"铬（酵母铬）", dose:"200μg", timing:"随餐", benefit:"改善胰岛素信号，降低对糖类的渴望", note:"证据强度中等；适合有血糖波动问题的用户", type:"supplement" },
  ],
};

// ── 5. 每日健康提示 — 按目标 ────────────────────────────────
export const DAILY_TIPS = {
  rehab: [
    "今天注意在坐下和起立时有意识地使用臀肌发力，而非让腰椎代偿。",
    "喝足够的水（体重×30ml/kg）有助于关节软骨的润滑和营养输送。",
    "睡前可以做5-10分钟的横膈膜呼吸，激活副交感神经，降低炎症标志物。",
    "如果今天疼痛评分（0-10）高于5分，请降低训练强度或跳过今天的力量训练。",
    "避免长时间保持同一姿势——每45分钟站起来走动2分钟。",
    "冷热交替浴（热2分钟+冷1分钟 × 3轮）能有效促进局部血液循环，加速恢复。",
  ],
  hypertrophy: [
    "今天的蛋白质目标：体重×2g。优先从食物中获取，补剂作为补充。",
    "睡前避免大量碳水化合物——影响深度睡眠和夜间生长激素分泌。",
    "训练前20分钟的动态热身，能将训练表现提升约10%，更能降低受伤风险。",
    "组间休息90-180秒（肌肥大区间），过短会降低后续组数的质量。",
  ],
  fatloss: [
    "蛋白质是减脂期最重要的营养素——高蛋白摄入保护肌肉，提升饱腹感。目标：体重×1.8g。",
    "充足睡眠（7-9小时）对减脂至关重要——睡眠不足会让皮质醇升高40%，直接抑制脂肪分解。",
    "非运动性热量消耗（NEAT）——多走楼梯、站立办公、增加日常步数，可额外消耗200-400大卡。",
  ],
};

// ── 6. 康复部位、病史选项 ───────────────────────────────────
export const REHAB_AREAS = [
  "颈椎 / 颈部","肩关节 / 肩袖","肘关节 / 网球肘","腕关节 / 手",
  "腰椎 / 下背","髋关节 / 臀部","膝关节 / 前交叉","踝关节 / 跟腱",
  "核心 / 骨盆底","全脊柱侧弯","术后恢复","其他",
];

export const CONDITIONS = [
  "骨质疏松","椎间盘突出","关节置换术后","ACL重建术后",
  "高血压","II型糖尿病","肥胖症","产后恢复",
];

// ── 7. 周计划数据 ────────────────────────────────────────────
// 定义基础计划，generateWeekPlan() 根据周次调整强度
const REHAB_BASE_WEEK = [
  { day:"MON", focus:"评估与神经激活", intensity:38, color:"#4d9de0",
    exerciseIds:["diaphragm_breathing","dead_bug","isometric_hold"],
    neuro:"疼痛神经科学教育：今天的目标不是消除疼痛，而是重建大脑对该区域的安全感知。",
    duration:"40 min" },
  { day:"TUE", focus:"运动控制训练", intensity:48, color:"#4d9de0",
    exerciseIds:["clamshell","bird_dog","wall_angel"],
    neuro:"运动皮质重组：缓慢、精准的控制动作比大重量更能重建神经-肌肉连接。",
    duration:"45 min" },
  { day:"WED", focus:"本体感觉重建", intensity:52, color:"#1D9E75",
    exerciseIds:["dead_bug","isometric_hold","diaphragm_breathing"],
    neuro:"小脑可塑性：不稳定面训练迫使小脑建立更精细的肌肉协调地图。",
    duration:"45 min" },
  { day:"THU", focus:"渐进力量重建", intensity:62, color:"#1D9E75",
    exerciseIds:["bird_dog","clamshell","isometric_hold"],
    neuro:"离心优先原则：肌腱胶原纤维在离心负荷下重排最整齐，是最安全的早期强化方式。",
    duration:"50 min" },
  { day:"FRI", focus:"功能整合", intensity:65, color:"#dfa830",
    exerciseIds:["dead_bug","bird_dog","wall_angel"],
    neuro:"情境学习：在轻度疲劳下练习功能动作，训练神经系统在现实条件下维持保护性激活。",
    duration:"55 min" },
  { day:"SAT", focus:"软组织维护", intensity:22, color:"#4d9de0",
    exerciseIds:["diaphragm_breathing"],
    neuro:"炎症调控：机械感受器刺激激活脊髓抑制性中间神经元，直接降低外周疼痛信号。",
    duration:"40 min" },
  { day:"SUN", focus:"完全休息", intensity:10, color:"#2a4035",
    exerciseIds:[],
    neuro:"HPA轴调节：睡眠质量直接影响炎症因子水平，康复期睡眠与治疗同等重要。",
    duration:"≤30 min" },
];

const HYPERTROPHY_BASE_WEEK = [
  { day:"MON", focus:"上肢推力日", intensity:85, color:"#1D9E75",
    exerciseIds:["bench_press","face_pull","dead_bug"],
    neuro:"CNS预激活：热身期振动拉伸+关节离心控制，降低损伤风险窗口。",
    duration:"65 min" },
  { day:"TUE", focus:"下肢主导日", intensity:90, color:"#D85A30",
    exerciseIds:["barbell_squat","bird_dog"],
    neuro:"神经募集峰值日：正式组前做爆发跳，激活快肌纤维募集效率。",
    duration:"70 min" },
  { day:"WED", focus:"主动恢复日", intensity:28, color:"#4d9de0",
    exerciseIds:["diaphragm_breathing","dead_bug"],
    neuro:"副交感激活：延长呼气（4-7-8呼吸法），加速皮质醇清除，促进蛋白质合成。",
    duration:"45 min" },
  { day:"THU", focus:"上肢拉力日", intensity:82, color:"#1D9E75",
    exerciseIds:["pull_up","face_pull","bird_dog"],
    neuro:"后链预激活：肩胛骨稳定训练置前，避免肩袖撞击综合征。",
    duration:"60 min" },
  { day:"FRI", focus:"下肢爆发日", intensity:78, color:"#dfa830",
    exerciseIds:["barbell_squat","dead_bug"],
    neuro:"快慢肌转化：组间用等长收缩桥接，延长肌张力时间而不增加系统疲劳。",
    duration:"60 min" },
  { day:"SAT", focus:"弱点与矫正日", intensity:55, color:"#a07ee0",
    exerciseIds:["face_pull","wall_angel","clamshell"],
    neuro:"皮质重组：多平面、非线性动作刺激大脑运动皮质建立新连接。",
    duration:"50 min" },
  { day:"SUN", focus:"完全休息", intensity:10, color:"#2a4035",
    exerciseIds:[],
    neuro:"生长激素峰值窗口：深度睡眠是所有训练适应发生的场所，不可压缩。",
    duration:"≤30 min" },
];

// 根据周次调整强度（渐进超负荷 + 第4、8、12周减载）
export function generateWeekPlan(goalId, weekNumber) {
  const base = goalId === "rehab" ? REHAB_BASE_WEEK : HYPERTROPHY_BASE_WEEK;
  const isDeload = weekNumber % 4 === 0;
  const phaseBonus = Math.floor((weekNumber - 1) / 4) * 8; // 每阶段+8%强度

  return base.map(day => ({
    ...day,
    intensity: isDeload
      ? Math.round(day.intensity * 0.65) // 减载周降35%
      : Math.min(100, Math.round(day.intensity + phaseBonus * (day.intensity / 100))),
    isDeload,
    weekNote: isDeload
      ? "本周为减载周，强度降低，让神经系统和结缔组织充分恢复，为下一阶段蓄力。"
      : weekNumber <= 4 ? "神经适应阶段：重点是动作模式质量，不要追求重量。"
      : weekNumber <= 8 ? "力量积累阶段：在保持技术的前提下，每周尝试增加2-5%的负荷。"
      : "巅峰转化阶段：接近个人最大能力，注重恢复质量与心理准备。",
  }));
}

export const PHASE_LABELS = {
  1:  { phase:"神经适应期", weeks:"第1-4周",  desc:"建立正确动作模式，提升神经招募效率" },
  5:  { phase:"力量积累期", weeks:"第5-8周",  desc:"渐进超负荷，系统性增加工作容量" },
  9:  { phase:"巅峰转化期", weeks:"第9-12周", desc:"最大力量或功能输出峰值，评估进阶目标" },
};
