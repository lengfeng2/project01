import type { HanziInfo, Course } from '@/types'

export const hanziDatabase: Record<string, HanziInfo> = {
  '一': {
    char: '一',
    pinyin: ['yī'],
    radical: '一',
    strokes: 1,
    meaning: '数目，最小的正整数；也指相同、整个、专一',
    words: ['一个', '一起', '一样', '第一', '统一']
  },
  '二': {
    char: '二',
    pinyin: ['èr'],
    radical: '二',
    strokes: 2,
    meaning: '数目，一加一的和；也指第二、两样',
    words: ['二个', '第二', '二月', '二话', '二手']
  },
  '三': {
    char: '三',
    pinyin: ['sān'],
    radical: '一',
    strokes: 3,
    meaning: '数目，二加一的和；也指多次、多数',
    words: ['三个', '三月', '再三', '三国', '第三']
  },
  '四': {
    char: '四',
    pinyin: ['sì'],
    radical: '口',
    strokes: 5,
    meaning: '数目，三加一的和；也指第四',
    words: ['四个', '四月', '四方', '四季', '四周']
  },
  '五': {
    char: '五',
    pinyin: ['wǔ'],
    radical: '一',
    strokes: 4,
    meaning: '数目，四加一的和；也指第五',
    words: ['五个', '五月', '五官', '五彩', '五星']
  },
  '六': {
    char: '六',
    pinyin: ['liù', 'lù'],
    radical: '八',
    strokes: 4,
    meaning: '数目，五加一的和；也指第六',
    words: ['六个', '六月', '六书', '六合', '六畜']
  },
  '七': {
    char: '七',
    pinyin: ['qī'],
    radical: '一',
    strokes: 2,
    meaning: '数目，六加一的和；也指第七',
    words: ['七个', '七月', '七夕', '七窍', '七律']
  },
  '八': {
    char: '八',
    pinyin: ['bā'],
    radical: '八',
    strokes: 2,
    meaning: '数目，七加一的和；也指第八',
    words: ['八个', '八月', '八方', '八卦', '八仙']
  },
  '九': {
    char: '九',
    pinyin: ['jiǔ'],
    radical: '丿',
    strokes: 2,
    meaning: '数目，八加一的和；也指第九、多数',
    words: ['九个', '九月', '九州', '九霄', '九泉']
  },
  '十': {
    char: '十',
    pinyin: ['shí'],
    radical: '十',
    strokes: 2,
    meaning: '数目，九加一的和；也指第十、完备',
    words: ['十个', '十月', '十分', '十足', '十全十美']
  },
  '人': {
    char: '人',
    pinyin: ['rén'],
    radical: '人',
    strokes: 2,
    meaning: '能制造工具并使用工具进行劳动的高等动物',
    words: ['人们', '人民', '人类', '大人', '女人']
  },
  '大': {
    char: '大',
    pinyin: ['dà', 'dài', 'tài'],
    radical: '大',
    strokes: 3,
    meaning: '在体积、面积、数量、力量等方面超过一般或超过所比较的对象',
    words: ['大小', '大家', '大学', '大人', '大海']
  },
  '小': {
    char: '小',
    pinyin: ['xiǎo'],
    radical: '小',
    strokes: 3,
    meaning: '在体积、面积、数量、力量等方面不及一般或不及所比较的对象',
    words: ['大小', '小孩', '小时', '小心', '小说']
  },
  '上': {
    char: '上',
    pinyin: ['shàng', 'shǎng'],
    radical: '一',
    strokes: 3,
    meaning: '位置在高处的；等级或品质高的；次序或时间在前的',
    words: ['上下', '上面', '上午', '上班', '上升']
  },
  '下': {
    char: '下',
    pinyin: ['xià'],
    radical: '一',
    strokes: 3,
    meaning: '位置在低处的；等级或品质低的；次序或时间在后的',
    words: ['上下', '下面', '下午', '下来', '下雨']
  },
  '中': {
    char: '中',
    pinyin: ['zhōng', 'zhòng'],
    radical: '丨',
    strokes: 4,
    meaning: '跟四周的距离相等；中心；在范围内；内部',
    words: ['中间', '中国', '中心', '中午', '中学']
  },
  '日': {
    char: '日',
    pinyin: ['rì'],
    radical: '日',
    strokes: 4,
    meaning: '太阳；白天；一昼夜；每天',
    words: ['日月', '日子', '今日', '日本', '日常']
  },
  '月': {
    char: '月',
    pinyin: ['yuè'],
    radical: '月',
    strokes: 4,
    meaning: '月亮；月球；计时的单位；像月亮的形状',
    words: ['日月', '月亮', '月份', '月光', '月饼']
  },
  '水': {
    char: '水',
    pinyin: ['shuǐ'],
    radical: '水',
    strokes: 4,
    meaning: '一种无色无味的透明液体；河流；附加的费用或额外的收入',
    words: ['水果', '水平', '水泥', '开水', '河水']
  },
  '火': {
    char: '火',
    pinyin: ['huǒ'],
    radical: '火',
    strokes: 4,
    meaning: '物体燃烧时所发的光和焰；枪炮弹药；比喻暴躁或愤怒',
    words: ['火车', '火灾', '火山', '点火', '发火']
  },
  '木': {
    char: '木',
    pinyin: ['mù'],
    radical: '木',
    strokes: 4,
    meaning: '树木；木材；棺材；质朴；麻木',
    words: ['木头', '树木', '木材', '草木', '木兰']
  },
  '土': {
    char: '土',
    pinyin: ['tǔ'],
    radical: '土',
    strokes: 3,
    meaning: '土壤；泥土；土地；本地的；不合潮流的',
    words: ['土地', '泥土', '黄土', '本土', '乡土']
  },
  '金': {
    char: '金',
    pinyin: ['jīn'],
    radical: '金',
    strokes: 8,
    meaning: '金属元素，符号Au；钱；金属制的兵器或印信',
    words: ['金属', '黄金', '金子', '金钱', '金色']
  },
  '山': {
    char: '山',
    pinyin: ['shān'],
    radical: '山',
    strokes: 3,
    meaning: '地面形成的高耸的部分；形状像山的东西；蚕蔟',
    words: ['山水', '山峰', '山谷', '青山', '高山']
  },
  '石': {
    char: '石',
    pinyin: ['shí', 'dàn'],
    radical: '石',
    strokes: 5,
    meaning: '构成地壳的坚硬物质；石刻；古代用来治病的石针',
    words: ['石头', '石油', '岩石', '钻石', '石头记']
  },
  '田': {
    char: '田',
    pinyin: ['tián'],
    radical: '田',
    strokes: 5,
    meaning: '种植农作物的土地；蕴藏矿物可供开采的地带',
    words: ['田地', '农田', '水田', '油田', '梯田']
  },
  '天': {
    char: '天',
    pinyin: ['tiān'],
    radical: '大',
    strokes: 4,
    meaning: '地面的高空；一昼夜；季节；天气；自然的',
    words: ['天空', '今天', '明天', '天气', '春天']
  },
  '地': {
    char: '地',
    pinyin: ['dì', 'de'],
    radical: '土',
    strokes: 6,
    meaning: '地球；地面；土地；地点；地位；质地',
    words: ['土地', '地方', '地球', '地址', '地图']
  },
  '我': {
    char: '我',
    pinyin: ['wǒ'],
    radical: '戈',
    strokes: 7,
    meaning: '自称，自己；自己的一方',
    words: ['我们', '我的', '自我', '忘我', '我行我素']
  },
  '你': {
    char: '你',
    pinyin: ['nǐ'],
    radical: '亻',
    strokes: 7,
    meaning: '第二人称代词；泛指任何人',
    words: ['你们', '你的', '你好', '迷你', '你追我赶']
  },
  '他': {
    char: '他',
    pinyin: ['tā'],
    radical: '亻',
    strokes: 5,
    meaning: '第三人称代词，指男性；别的，其他的',
    words: ['他们', '他的', '他人', '其他', '他日']
  },
  '她': {
    char: '她',
    pinyin: ['tā'],
    radical: '女',
    strokes: 6,
    meaning: '第三人称代词，指女性',
    words: ['她们', '她的', '她家', '她人', '她说']
  },
  '是': {
    char: '是',
    pinyin: ['shì'],
    radical: '日',
    strokes: 9,
    meaning: '对，正确；表示解释或分类；表示存在',
    words: ['是的', '不是', '是非', '但是', '可是']
  },
  '有': {
    char: '有',
    pinyin: ['yǒu', 'yòu'],
    radical: '月',
    strokes: 6,
    meaning: '存在；表示所属；表示发生、出现；表示估量或比较',
    words: ['没有', '拥有', '具有', '有关', '有时']
  },
  '在': {
    char: '在',
    pinyin: ['zài'],
    radical: '土',
    strokes: 6,
    meaning: '存在；生存；表示人或事物的位置；在于；决定于',
    words: ['现在', '正在', '存在', '在意', '在家']
  },
  '不': {
    char: '不',
    pinyin: ['bù', 'fǒu'],
    radical: '一',
    strokes: 4,
    meaning: '表示否定；表示疑问、揣测；表示无须、不必',
    words: ['不是', '不要', '不同', '不行', '不能']
  },
  '了': {
    char: '了',
    pinyin: ['le', 'liǎo'],
    radical: '乙',
    strokes: 2,
    meaning: '表示动作或变化已经完成；表示肯定的语气',
    words: ['好了', '行了', '吃了', '走了', '了如指掌']
  },
  '会': {
    char: '会',
    pinyin: ['huì', 'kuài'],
    radical: '人',
    strokes: 6,
    meaning: '聚合；见面；有一定目的的集会；理解；擅长',
    words: ['开会', '会议', '学会', '社会', '机会']
  },
  '要': {
    char: '要',
    pinyin: ['yào', 'yāo'],
    radical: '覀',
    strokes: 9,
    meaning: '重要；希望得到；请求；将要；如果',
    words: ['不要', '重要', '主要', '需要', '只要']
  },
  '能': {
    char: '能',
    pinyin: ['néng', 'nài'],
    radical: '厶',
    strokes: 10,
    meaning: '能力；才干；有能力的；能够；可以',
    words: ['能够', '可能', '能力', '才能', '技能']
  },
  '就': {
    char: '就',
    pinyin: ['jiù'],
    radical: '尢',
    strokes: 12,
    meaning: '凑近；到；开始从事；被；完成；表示加强肯定',
    words: ['就是', '就会', '成就', '就业', '迁就']
  },
  '这': {
    char: '这',
    pinyin: ['zhè', 'zhèi'],
    radical: '辶',
    strokes: 7,
    meaning: '指示代词，指较近的人或事物；这时候',
    words: ['这里', '这个', '这样', '这些', '这时候']
  },
  '那': {
    char: '那',
    pinyin: ['nà', 'nǎ', 'nèi', 'nā'],
    radical: '阝',
    strokes: 6,
    meaning: '指示代词，指较远的人或事物；那时候',
    words: ['那里', '那个', '那样', '那些', '那么']
  },
  '学': {
    char: '学',
    pinyin: ['xué'],
    radical: '子',
    strokes: 8,
    meaning: '学习；模仿；学问；学科；学校',
    words: ['学习', '学生', '学校', '数学', '科学']
  },
  '生': {
    char: '生',
    pinyin: ['shēng'],
    radical: '生',
    strokes: 5,
    meaning: '生育；出生；生长；生存；生命；生平',
    words: ['生活', '生命', '学生', '生产', '发生']
  },
  '好': {
    char: '好',
    pinyin: ['hǎo', 'hào'],
    radical: '女',
    strokes: 6,
    meaning: '优点多的；令人满意的；友爱；健康；表示赞许',
    words: ['好人', '好处', '好像', '好看', '爱好']
  },
  '想': {
    char: '想',
    pinyin: ['xiǎng'],
    radical: '心',
    strokes: 13,
    meaning: '思考；思索；推测；认为；希望；打算；想念',
    words: ['想法', '想象', '思想', '想念', '感想']
  },
  '爱': {
    char: '爱',
    pinyin: ['ài'],
    radical: '爫',
    strokes: 10,
    meaning: '对人或事物有很深的感情；喜欢；爱护；爱惜',
    words: ['爱情', '爱人', '喜爱', '热爱', '爱好']
  },
  '说': {
    char: '说',
    pinyin: ['shuō', 'shuì', 'yuè'],
    radical: '讠',
    strokes: 9,
    meaning: '用话来表达意思；解释；言论；责备；介绍',
    words: ['说话', '说明', '小说', '传说', '听说']
  },
  '看': {
    char: '看',
    pinyin: ['kàn', 'kān'],
    radical: '目',
    strokes: 9,
    meaning: '使视线接触人或物；观察并加以判断；访问；照料',
    words: ['看见', '看书', '看法', '观看', '看望']
  },
  '听': {
    char: '听',
    pinyin: ['tīng'],
    radical: '口',
    strokes: 7,
    meaning: '用耳朵接受声音；听从；接受；治理；判断',
    words: ['听见', '听话', '听力', '倾听', '打听']
  },
  '吃': {
    char: '吃',
    pinyin: ['chī'],
    radical: '口',
    strokes: 6,
    meaning: '把食物等放到嘴里经过咀嚼咽下去；依靠某种事物来生活',
    words: ['吃饭', '吃水', '吃苦', '吃惊', '小吃']
  },
  '喝': {
    char: '喝',
    pinyin: ['hē', 'hè'],
    radical: '口',
    strokes: 12,
    meaning: '把液体或流食咽下去；大声喊叫',
    words: ['喝水', '喝茶', '喝酒', '喝彩', '吆喝']
  },
  '走': {
    char: '走',
    pinyin: ['zǒu'],
    radical: '走',
    strokes: 7,
    meaning: '人或鸟兽的脚交互向前移动；跑；移动；离去',
    words: ['走路', '行走', '离开', '走私', '走访']
  },
  '来': {
    char: '来',
    pinyin: ['lái'],
    radical: '木',
    strokes: 7,
    meaning: '从别的地方到说话人所在的地方；未来；做某个动作',
    words: ['来到', '回来', '来往', '未来', '以来']
  },
  '去': {
    char: '去',
    pinyin: ['qù'],
    radical: '厶',
    strokes: 5,
    meaning: '从所在地到别的地方；离开；失去；除掉',
    words: ['出去', '回去', '过去', '失去', '去年']
  },
  '出': {
    char: '出',
    pinyin: ['chū'],
    radical: '凵',
    strokes: 5,
    meaning: '从里面到外面；来到；超出；出产；发出',
    words: ['出去', '出来', '出现', '出发', '出版']
  },
  '入': {
    char: '入',
    pinyin: ['rù'],
    radical: '入',
    strokes: 2,
    meaning: '进去；参加；合乎；收入',
    words: ['进入', '入口', '出入', '加入', '收入']
  },
  '开': {
    char: '开',
    pinyin: ['kāi'],
    radical: '廾',
    strokes: 4,
    meaning: '使关闭着的东西不再关闭；打通；分离；举行',
    words: ['开门', '开放', '开始', '开会', '展开']
  },
  '关': {
    char: '关',
    pinyin: ['guān'],
    radical: '丷',
    strokes: 6,
    meaning: '使开着的物体合拢；放在里面不使出来；（企业等）倒闭',
    words: ['关门', '关心', '关系', '开关', '海关']
  },
  '多': {
    char: '多',
    pinyin: ['duō'],
    radical: '夕',
    strokes: 6,
    meaning: '数量大；超出原有或应有的数目；过分；不必要的',
    words: ['多少', '很多', '多数', '多余', '多么']
  },
  '少': {
    char: '少',
    pinyin: ['shǎo', 'shào'],
    radical: '小',
    strokes: 4,
    meaning: '数量小；不够原有或应有的数目；丢；遗失',
    words: ['多少', '少数', '减少', '至少', '少年']
  },
  '长': {
    char: '长',
    pinyin: ['cháng', 'zhǎng'],
    radical: '长',
    strokes: 4,
    meaning: '两点之间的距离大；长度；长处；对某事做得特别好',
    words: ['长度', '长短', '成长', '增长', '长处']
  },
  '短': {
    char: '短',
    pinyin: ['duǎn'],
    radical: '矢',
    strokes: 12,
    meaning: '两端之间的距离小；缺少；欠；缺点',
    words: ['长短', '短小', '短处', '长短', '短期']
  },
  '高': {
    char: '高',
    pinyin: ['gāo'],
    radical: '高',
    strokes: 10,
    meaning: '从下向上距离大；高度；等级在上的；敬辞',
    words: ['高度', '高山', '高大', '高兴', '高级']
  },
  '低': {
    char: '低',
    pinyin: ['dī'],
    radical: '亻',
    strokes: 7,
    meaning: '从下向上距离小；在一般标准或平均程度之下；等级在下的',
    words: ['高度', '低头', '降低', '高低', '低落']
  },
  '快': {
    char: '快',
    pinyin: ['kuài'],
    radical: '忄',
    strokes: 7,
    meaning: '速度高；走路、做事等费的时间短；快要；将要',
    words: ['快乐', '快速', '快点', '赶快', '轻快']
  },
  '慢': {
    char: '慢',
    pinyin: ['màn'],
    radical: '忄',
    strokes: 14,
    meaning: '速度低；走路、做事等费的时间长；从缓；态度冷淡',
    words: ['缓慢', '慢慢', '慢跑', '怠慢', '轻慢']
  },
  '新': {
    char: '新',
    pinyin: ['xīn'],
    radical: '斤',
    strokes: 13,
    meaning: '刚出现的或刚经验到的；性质上改变得更好的；使变成新的',
    words: ['新闻', '新鲜', '新年', '清新', '创新']
  },
  '旧': {
    char: '旧',
    pinyin: ['jiù'],
    radical: '日',
    strokes: 5,
    meaning: '过去的；过时的；因经过长时间或经过使用而变色或变形的',
    words: ['新旧', '旧事', '依旧', '怀旧', '陈旧']
  },
  '早': {
    char: '早',
    pinyin: ['zǎo'],
    radical: '日',
    strokes: 6,
    meaning: '早晨；表示事情的发生离现在已有一段时间；时间在先的',
    words: ['早晨', '早上', '早晚', '清早', '早期']
  },
  '晚': {
    char: '晚',
    pinyin: ['wǎn'],
    radical: '日',
    strokes: 11,
    meaning: '晚上；时间靠后的；比规定的或合适的时间靠后',
    words: ['晚上', '傍晚', '晚年', '夜晚', '晚会']
  },
  '明': {
    char: '明',
    pinyin: ['míng'],
    radical: '日',
    strokes: 8,
    meaning: '明亮；明白；清楚；公开；眼力好；懂得',
    words: ['明天', '明白', '明亮', '聪明', '发明']
  },
  '暗': {
    char: '暗',
    pinyin: ['àn'],
    radical: '日',
    strokes: 13,
    meaning: '光线不足；黑暗；隐藏不露的；糊涂；不明白',
    words: ['黑暗', '暗示', '暗淡', '昏暗', '暗自']
  },
  '前': {
    char: '前',
    pinyin: ['qián'],
    radical: '丷',
    strokes: 9,
    meaning: '在正面的；次序靠近头里的；过去的；较早的',
    words: ['前进', '前面', '前后', '以前', '面前']
  },
  '后': {
    char: '后',
    pinyin: ['hòu'],
    radical: '口',
    strokes: 6,
    meaning: '在背面的；未来的；较晚的；后代的人',
    words: ['后面', '前后', '后来', '以后', '落后']
  },
  '左': {
    char: '左',
    pinyin: ['zuǒ'],
    radical: '工',
    strokes: 5,
    meaning: '方位词，面向南时靠东的一边；偏；邪；错',
    words: ['左右', '左手', '左边', '左翼', '左倾']
  },
  '右': {
    char: '右',
    pinyin: ['yòu'],
    radical: '口',
    strokes: 5,
    meaning: '方位词，面向南时靠西的一边；崇尚；政治上保守的',
    words: ['左右', '右手', '右边', '右翼', '右倾']
  },
  '东': {
    char: '东',
    pinyin: ['dōng'],
    radical: '一',
    strokes: 5,
    meaning: '方位词，四个主要方向之一，太阳升起的一边；主人',
    words: ['东西', '东方', '东边', '东北', '房东']
  },
  '西': {
    char: '西',
    pinyin: ['xī'],
    radical: '覀',
    strokes: 6,
    meaning: '方位词，四个主要方向之一，太阳落下去的一边；西洋',
    words: ['东西', '西方', '西边', '西北', '西瓜']
  },
  '南': {
    char: '南',
    pinyin: ['nán', 'nā'],
    radical: '十',
    strokes: 9,
    meaning: '方位词，四个主要方向之一，早晨面对太阳时右手的一边',
    words: ['南方', '南边', '南北', '江南', '南瓜']
  },
  '北': {
    char: '北',
    pinyin: ['běi'],
    radical: '匕',
    strokes: 5,
    meaning: '方位词，四个主要方向之一，早晨面对太阳时左手的一边',
    words: ['北方', '北边', '南北', '北京', '北极']
  }
}

export const popularHanzi = [
  '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
  '人', '大', '小', '上', '下', '中', '日', '月', '水', '火'
]

export const courses: Course[] = [
  {
    id: 'basic-1',
    name: '基础笔画（一）',
    description: '学习最基本的汉字笔画：横、竖、撇、捺',
    characters: ['一', '十', '人', '八', '入', '大', '小', '上', '下', '中']
  },
  {
    id: 'basic-2',
    name: '数字汉字',
    description: '学习表示数字的汉字',
    characters: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']
  },
  {
    id: 'nature-1',
    name: '自然元素',
    description: '学习表示自然元素的汉字',
    characters: ['日', '月', '水', '火', '木', '土', '金', '山', '石', '田']
  },
  {
    id: 'space-1',
    name: '空间方位',
    description: '学习表示空间和方位的汉字',
    characters: ['天', '地', '上', '下', '前', '后', '左', '右', '东', '西', '南', '北']
  },
  {
    id: 'pronoun-1',
    name: '人称代词',
    description: '学习常用的人称代词',
    characters: ['我', '你', '他', '她', '人', '大', '小', '们']
  },
  {
    id: 'hsk1-1',
    name: 'HSK一级常用字（一）',
    description: 'HSK一级考试中的常用汉字',
    characters: ['是', '有', '在', '不', '了', '会', '要', '能', '就', '这', '那']
  },
  {
    id: 'hsk1-2',
    name: 'HSK一级常用字（二）',
    description: 'HSK一级考试中的常用汉字',
    characters: ['学', '生', '好', '想', '爱', '说', '看', '听', '吃', '喝']
  },
  {
    id: 'hsk1-3',
    name: 'HSK一级常用字（三）',
    description: 'HSK一级考试中的常用汉字',
    characters: ['走', '来', '去', '出', '入', '开', '关', '多', '少']
  },
  {
    id: 'adjective-1',
    name: '形容词（一）',
    description: '学习常用的形容词',
    characters: ['长', '短', '高', '低', '快', '慢', '新', '旧', '早', '晚']
  },
  {
    id: 'adjective-2',
    name: '形容词（二）',
    description: '学习常用的形容词',
    characters: ['明', '暗', '大', '小', '多', '少', '好', '坏', '美', '丑']
  }
]

export function getHanziInfo(char: string): HanziInfo | undefined {
  return hanziDatabase[char]
}

export function getRandomHanzi(): string {
  const chars = Object.keys(hanziDatabase)
  return chars[Math.floor(Math.random() * chars.length)]
}
