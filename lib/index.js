import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "应急金规划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "emergency_fund",
    description: "应急金规划：按参数返回家庭财务规划方案。",
    parameters: {"monthly":{"type":"number","description":"月支出（元），默认5000"},"months":{"type":"number","description":"应急月数（3-6），默认6"},"monthlySave":{"type":"number","description":"每月能存多少（元），默认2000"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const monthly = Number(a.monthly) || 5000;
  const months = Number(a.months) || 6;
  const target = monthly * months;
  const monthlySave = Number(a.monthlySave) || 2000;
  const monthsNeeded = Math.ceil(target / monthlySave);
  return { output: { monthlyCost: monthly, targetMonths: months, targetAmount: target, monthlySave, monthsToReach: monthsNeeded, note: "应急金 = 月支出 × 3-6个月；建议放活期/货币基金（随取随用），勿投股票。" } };
})(args),
  }));
}

export { apply, inject, name };
