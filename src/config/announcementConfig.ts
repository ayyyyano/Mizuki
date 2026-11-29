import type { AnnouncementConfig } from "../types/config";

// 公告栏配置
export const announcementConfig: AnnouncementConfig = {
	title: "你好，新朋友！", // 公告标题，填空使用i18n字符串Key.announcement
	content:
		"若你也拥有一个个人站点，欢迎邮件联系我交换友链 (请先添加本站到你的友链列表中)！", // 公告内容
	closable: true, // 允许用户关闭公告
	link: {
		enable: true, // 启用链接
		text: "查看本站信息", // 链接文本
		url: "https://blog.nekro.top/friends/", // 链接 URL
		external: false, // 内部链接
	},
};
