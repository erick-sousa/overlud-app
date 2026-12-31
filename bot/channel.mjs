// lowercase
export const channel = "squishyyboi";

const extraAdmins = ["squishyyboi"];

export function canUseAdmin(userName, channelsTheyMod) {
  return (
    userName === channel ||
    extraAdmins.includes(userName) ||
    channelsTheyMod.includes(channel)
  );
}
