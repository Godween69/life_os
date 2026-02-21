
```
lifeos
├─ back
│  ├─ .prettierrc
│  ├─ eslint.config.mjs
│  ├─ nest-cli.json
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ README.md
│  ├─ src
│  │  ├─ app.controller.spec.ts
│  │  ├─ app.controller.ts
│  │  ├─ app.module.ts
│  │  ├─ app.service.ts
│  │  ├─ auth
│  │  │  ├─ auth.controller.spec.ts
│  │  │  ├─ auth.controller.ts
│  │  │  ├─ auth.module.ts
│  │  │  ├─ auth.service.spec.ts
│  │  │  ├─ auth.service.ts
│  │  │  ├─ dto
│  │  │  │  ├─ forgot-password.dto.ts
│  │  │  │  ├─ login.dto.ts
│  │  │  │  └─ register.dto.ts
│  │  │  └─ entities
│  │  │     └─ auth.entity.ts
│  │  ├─ feedback
│  │  │  ├─ dto
│  │  │  │  └─ create-feedback.dto.ts
│  │  │  ├─ feedback.controller.ts
│  │  │  ├─ feedback.module.ts
│  │  │  └─ feedback.service.ts
│  │  ├─ mail
│  │  │  ├─ mail.module.ts
│  │  │  └─ mail.service.ts
│  │  ├─ main.ts
│  │  └─ users
│  │     ├─ user.entity.ts
│  │     ├─ users.module.ts
│  │     └─ users.service.ts
│  ├─ test
│  │  ├─ app.e2e-spec.ts
│  │  └─ jest-e2e.json
│  ├─ tsconfig.build.json
│  └─ tsconfig.json
└─ front
   ├─ eslint.config.js
   ├─ index.html
   ├─ package-lock.json
   ├─ package.json
   ├─ public
   │  └─ vite.svg
   ├─ README.md
   ├─ src
   │  ├─ App.css
   │  ├─ App.tsx
   │  ├─ assets
   │  │  └─ react.svg
   │  ├─ components
   │  │  ├─ auth
   │  │  │  ├─ api
   │  │  │  │  ├─ Api.ts
   │  │  │  │  ├─ apiError.ts
   │  │  │  │  └─ apiTypes.ts
   │  │  │  ├─ Auth.tsx
   │  │  │  ├─ AuthForms.css
   │  │  │  ├─ ForgotPasswordForm.tsx
   │  │  │  ├─ LoginForm.tsx
   │  │  │  ├─ passwordValidation.ts
   │  │  │  ├─ RegisterForm.tsx
   │  │  │  └─ ResetPasswordForm.tsx
   │  │  ├─ feedback
   │  │  │  ├─ api
   │  │  │  │  ├─ feedbackApi.ts
   │  │  │  │  └─ feedbackTypes.ts
   │  │  │  ├─ Feedback.css
   │  │  │  └─ FeedbackForm.tsx
   │  │  └─ modal
   │  │     ├─ GlobalModal.tsx
   │  │     ├─ Modal.css
   │  │     └─ Modal.tsx
   │  ├─ context
   │  │  ├─ ModalContext.ts
   │  │  ├─ ModalProvider.tsx
   │  │  └─ useModal.ts
   │  ├─ global.d.ts
   │  ├─ index.css
   │  ├─ main.tsx
   │  ├─ pages
   │  │  ├─ AuthPage.tsx
   │  │  ├─ DashboardPage.tsx
   │  │  ├─ ResetPasswordPage.tsx
   │  │  └─ VerifyEmailPage.tsx
   │  └─ shared
   │     └─ api
   │        └─ axiosErrorGuard.ts
   ├─ tsconfig.app.json
   ├─ tsconfig.json
   ├─ tsconfig.node.json
   └─ vite.config.ts

```