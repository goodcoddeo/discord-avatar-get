interface DiscordUser {
	id: string;
	username: string;
	avatar: string | null;
	banner: string | null;
}

const BOT_TOKEN = "YOUR_BOT_TOKEN_HERE";
const BASE_URL = "https://discord.com/api/v10";
const CDN_URL = "https://cdn.discordapp.com";

async function fetchUser(userId: string): Promise<DiscordUser> {
	const response = await fetch(`${BASE_URL}/users/${userId}`, {
		headers: {
			Authorization: `Bot ${BOT_TOKEN}`,
		},
	});

	if (!response.ok) {
		throw new Error(`디스코드 API 호출 실패: ${response.statusText}`);
	}

	return response.json();
}

function getExtension(hash: string, animated: boolean): string {
	return animated && hash.startsWith("a_") ? "gif" : "png";
}

/**
 * 유저의 아바타 URL을 반환하는 함수
 * @param userId 디스코드 유저 ID
 * @param animated GIF 애니메이션 활성화 여부 (기본값: false)
 */
async function getAvatar(userId: string, animated: boolean = false): Promise<string | null> {
	try {
		const user = await fetchUser(userId);
		if (!user.avatar) return null;

		const ext = getExtension(user.avatar, animated);
		return `${CDN_URL}/avatars/${user.id}/${user.avatar}.${ext}`;
	} catch (error) {
		console.error("getAvatar 에러:", error);
		return null;
	}
}

/**
 * 유저의 배너 URL을 반환하는 함수
 * @param userId 디스코드 유저 ID
 * @param animated GIF 애니메이션 활성화 여부
 */
async function getBanner(userId: string, animated: boolean = false): Promise<string | null> {
	try {
		const user = await fetchUser(userId);
		if (!user.banner) return null;

		const ext = getExtension(user.banner, animated);
		return `${CDN_URL}/banners/${user.id}/${user.banner}.${ext}`;
	} catch (error) {
		console.error("getBanner 에러:", error);
		return null;
	}
}



/** 
 * Example
 */
(async () => {
	const userId = "1483067034085626037";
	const avatarStatic = await getAvatar(userId);
	const bannerStatic = await getBanner(userId, false);
	const avatarAnimated = await getAvatar(userId, true);
	const bannerAnimated = await getBanner(userId, true);

	console.log("정적 아바타:", avatarStatic);
	console.log("정적 배너:", bannerStatic);
	console.log("애니메이션 아바타:", avatarAnimated);
	console.log("애니메이션 배너:", bannerAnimated);
})();
