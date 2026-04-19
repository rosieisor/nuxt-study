// middleware: 라우트 진입 전에 실행되는 함수. 인증 체크, 권한 확인, 리다이렉트 등 사용
export default function (context) {
    console.log("Middleware: user-agent");
    console.log("context:", context.req.headers["user-agent"]);
}
