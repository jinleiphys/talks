<template>
  <!-- what the job is: the AI company sends an engineer to work at the user's place -->
  <svg class="fde-art" viewBox="0 0 1088 200">
    <rect class="box" x="2" y="6" width="318" height="188" rx="10" />
    <text class="h" x="161" y="84">AI 公司</text><text x="161" y="130">有模型，不懂用户的行当</text>
    <path class="go" d="M334 112H512M496 98l17 14-17 14" /><text x="423" y="92">派人过去</text>
    <rect class="box" x="528" y="6" width="558" height="188" rx="10" />
    <circle class="man" cx="604" cy="62" r="25" /><path class="man" d="M556 150c0-34 20-54 48-54s48 20 48 54z" />
    <text class="fde-name" x="604" y="182">FDE</text>
    <text class="h" x="872" y="84">用户那里</text><text x="872" y="130">有问题，有数据，不会用 AI</text>
  </svg>
</template>

<style scoped>
.fde-art { display: block; width: 100%; margin-top: 20px; }
.box { fill: var(--plate); stroke: var(--hi); stroke-width: 2.5; }
.go { fill: none; stroke: var(--hi); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.man { fill: var(--hi); }
text { font-family: var(--f); font-size: 26px; fill: var(--ink); text-anchor: middle; }
.h { font-size: 38px; font-weight: 500; } .fde-name { font-size: 28px; font-weight: 600; fill: var(--hi); }
</style>
