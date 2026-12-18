const contentUpdates = [
  [
    'data-subtitle="客户、回款与团队执行" aria-label="力之诚核心案例"><span class="cover-top"><span>AI BUSINESS OS</span><span>01 / 06</span></span><span class="cover-icon"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NpTobDLwwoKouzxZJCicP4AInyd" alt="力之诚经营中枢图标"></span><h3>力之诚</h3><p>整合客户档案、应收回款与员工日报，将拜访准备、催收跟进和任务分派纳入统一的经营协同流程。</p><span class="cover-bottom"><span>CUSTOMER · CASH · TEAM</span>',
    'data-subtitle="客户、团队执行与供应链金融规划" aria-label="力之诚核心案例"><span class="cover-top"><span>AI BUSINESS OS</span><span>01 / 06</span></span><span class="cover-icon"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NpTobDLwwoKouzxZJCicP4AInyd" alt="力之诚经营中枢图标"></span><h3>力之诚</h3><p>整合客户档案与员工日报，支持拜访准备和任务分派；应收账款模块尚在规划，拟探索以供应链金融提升企业资金周转效率。</p><span class="cover-bottom"><span>CUSTOMER · TEAM · FINANCE CONCEPT</span>'
  ],
  [
    '以真实业务流程为起点，完成问题定义、规则设计、人机分工与产品验收，并借助 AI Coding 将客户拜访、回款催收、任务分派等场景落地为可用产品。',
    '以真实业务流程为起点，完成问题定义、规则设计、人机分工与产品验收，并借助 AI Coding 将客户拜访、任务分派等场景落地为可用产品，同时探索供应链金融与资金周转效率的产品化方向。'
  ],
  [
    '系统整合客户、回款与团队执行信息，支持拜访准备、催收跟进与任务安排，推动业务数据转化为可执行、可追踪的经营动作。',
    '系统整合客户与团队执行信息，支持拜访准备与任务安排；应收账款模块尚未开发，当前规划以供应链金融为方向，探索提升企业整体资金周转效率。'
  ],
  [
    '<article class="system-card"><span class="system-no">02 / CASH FLOW</span><div class="system-icon"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DuWpbXzrVoJCuhx5udkciCN6nhN" alt="应收回款轨道图标"></div><h3>应收回款</h3><p>统一管理账龄、负责人、约定收款日、质保金、目标缺口与本周催收事项，将应收数据转化为明确的回款行动。</p></article>',
    '<article class="system-card"><span class="system-no">02 / FINANCE CONCEPT</span><div class="system-icon"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DuWpbXzrVoJCuhx5udkciCN6nhN" alt="供应链金融规划图标"></div><h3>应收账款 · 规划中</h3><p>该模块尚未开发。初步设想是引入供应链金融机制，连接企业应收信息与融资协同，探索缩短资金占用周期、提升整体资金周转效率。</p></article>'
  ],
  [
    '<section class="case-block finance-panel reveal" aria-labelledby="financeTitle"><div class="finance-grid"><div><span class="case-kicker">03 / FROM BALANCE TO ACTION</span><h3 id="financeTitle">回款管理，<br>不止一个余额。</h3><p>系统分别管理货款与质保金，记录账龄、约定收款日、负责人及回款流水，并结合年度目标、实际回款与到期约定金额计算后续回款缺口。</p><p>系统据此明确<b>每笔款项的负责人、约定回款时间与本周催收优先级。</b></p></div><div><div class="money-flow"><div class="money-step"><span>01 / TARGET</span><b>年度目标<br>拆到后续月份</b></div><div class="money-step"><span>02 / GAP</span><b>实际回款与到期约定<br>计算目标缺口</b></div><div class="money-step"><span>03 / ACTION</span><b>老账与未约定账期<br>进入本周催收</b></div></div><div class="money-rules"><span class="money-rule">质保金独立管理，提示到期与缺失日期</span><span class="money-rule">导入异常进入待处理，不静默丢弃</span><span class="money-rule">新增导入不直接覆盖已确认账目</span><span class="money-rule">回款流水留痕，支持按月份回看</span></div></div></div></section>',
    '<section class="case-block finance-panel reveal" aria-labelledby="financeTitle"><div class="finance-grid"><div><span class="case-kicker">03 / SUPPLY CHAIN FINANCE CONCEPT</span><h3 id="financeTitle">应收账款，<br>从管理到资金周转。</h3><p><b>该功能模块目前尚未开发，以下内容属于产品方向设想。</b></p><p>初步思路是以企业应收账款为切入点，探索引入供应链金融协同，在真实贸易与合规风控基础上连接融资资源，减少资金占用，提升企业整体资金周转效率。</p></div><div><div class="money-flow"><div class="money-step"><span>01 / RECEIVABLES</span><b>梳理应收账款<br>明确业务信息基础</b></div><div class="money-step"><span>02 / FINANCE</span><b>探索供应链金融协同<br>连接融资资源</b></div><div class="money-step"><span>03 / EFFICIENCY</span><b>缩短资金占用周期<br>提升资金周转效率</b></div></div><div class="money-rules"><span class="money-rule">当前状态：规划中，尚未进入开发</span><span class="money-rule">业务前提：真实贸易与应收信息</span><span class="money-rule">边界设想：融资准入、授信与风控由合规金融机构完成</span><span class="money-rule">后续验证：业务流程、数据边界与实际资金周转成效</span></div></div></div></section>'
  ],
  [
    '客户资料、拜访记录、回款与日报分散在不同人员和工具中，信息记录了，却难以转化为下一步动作。我以客户档案为中心连接跟进、任务、应收和日报，让经营信息继续驱动责任分派与复盘。',
    '客户资料、拜访记录与日报分散在不同人员和工具中，信息记录了，却难以转化为下一步动作。我以客户档案为中心连接跟进、任务和日报，让经营信息继续驱动责任分派与复盘；应收账款则作为规划中的独立模块，探索以供应链金融提升资金周转效率。'
  ],
  [
    '<div class="compare-chain"><span>客户 · 拜访 · 回款 · 日报</span><i>→</i><span>组织经营闭环</span></div>',
    '<div class="compare-chain"><span>客户 · 拜访 · 日报 · 金融规划</span><i>→</i><span>组织经营闭环</span></div>'
  ]
];
