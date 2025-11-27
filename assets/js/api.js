// فایل مدیریت API
// در اینجا همهٔ درخواست‌های مربوط به سرور در یک جا متمرکز می‌شوند.

const API_BASE_URL = "https://jsonplaceholder.typicode.com"; // آدرس نمونه برای تست

const ApiManager = {
    // یک درخواست نمونه برای گرفتن یک پست
    async getExampleData() {
        try {
            const response = await fetch(API_BASE_URL + "/posts/1");
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const data = await response.json();
            // فقط بخش‌های موردنیاز را برمی‌گردانیم
            return {
                id: data.id,
                title: data.title,
                body: data.body
            };
        } catch (error) {
            console.error("API error:", error);
            // دادهٔ نمونه در صورت آفلاین بودن یا خطا
            return {
                id: 0,
                title: "دادهٔ نمونه (آفلاین)",
                body: "در حال حاضر به سرور واقعی متصل نیستیم."
            };
        }
    }
};
