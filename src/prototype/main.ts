import { UserProfile } from "./UserProfile";

const chief = new UserProfile("Гупало Іван", "finance", {
  canEditUsers: true,
  canApproveBudget: true,
  canAccessInternalTools: true,
});

const deputy = chief.clone() as UserProfile;
deputy.username = "Коваль Максим";
deputy.permissions.canEditUsers = false;

console.log("Оригінал:");
console.log(chief);

console.log("\nКопія:");
console.log(deputy);

console.log("\nПеревірка незалежності:");
console.log("chief !== deputy:", chief !== deputy);
console.log("chief.permissions !== deputy.permissions:", chief.permissions !== deputy.permissions);
console.log("chief.permissions.canEditUsers:", chief.permissions.canEditUsers);
console.log("deputy.permissions.canEditUsers:", deputy.permissions.canEditUsers);
