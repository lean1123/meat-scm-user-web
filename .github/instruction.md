Project Blueprint: User Web Application
Mục tiêu: Hướng dẫn GitHub Copilot xây dựng giao diện cho ứng dụng web của khách hàng. Tài liệu này định nghĩa kiến trúc, các thành phần cốt lõi và luồng phát triển từng tính năng.
Công nghệ sử dụng:
Framework: React.js (sử dụng Vite)
Quản lý State: Redux Toolkit
Gọi API: Axios
Quản lý Form: React Hook Form
Điều hướng: React Router DOM
Styling: Tailwind CSS
Animation: Framer Motion
Giai đoạn 1: Thiết lập Nền tảng & Kiến trúc

<!-- Copilot, hãy bắt đầu bằng cách thiết lập cấu trúc thư mục và các gói phụ thuộc cần thiết. -->

1.1. Cấu trúc Thư mục
Hãy tạo cấu trúc thư mục dự án như sau. Cấu trúc này giúp phân tách rõ ràng các mối quan tâm (separation of concerns).
code
Code
/src
├── api/
│ └── apiClient.ts # Cấu hình Axios instance
├── app/
│ └── store.ts # Cấu hình Redux store
├── assets/ # Chứa hình ảnh, fonts, etc.
├── components/
│ ├── common/ # Các component UI chung, có thể tái sử dụng (Button, Input, Card...)
│ ├── layout/ # Các component layout chính (Navbar, Footer, MainLayout...)
│ └── specific/ # Các component chỉ dành cho một tính năng cụ thể
├── features/ # Chứa các Redux slice cho từng tính năng
│ ├── auth/
│ │ └── authSlice.ts
│ ├── news/
│ │ └── newsSlice.ts
│ └── notifications/
│ └── notificationsSlice.ts
├── hooks/ # Chứa các custom hooks (useAuth, useApi...)
├── pages/ # Chứa các component trang (LoginPage, HomePage...)
├── routes/
│ ├── AppRoutes.tsx # Định nghĩa các route của ứng dụng
│ └── ProtectedRoute.tsx # Component bảo vệ route cho người dùng đã đăng nhập
├── styles/
│ └── index.css # File CSS toàn cục cho Tailwind
└── utils/ # Chứa các hàm tiện ích
1.2. Cài đặt & Cấu hình
Khởi tạo dự án React với Vite và TypeScript:
Prompt: Generate command to create a new React project with Vite and the typescript template.
Cài đặt các gói phụ thuộc chính:
Prompt: Generate npm install command for the following packages: redux @reduxjs/toolkit react-redux axios react-hook-form react-router-dom tailwindcss postcss autoprefixer framer-motion.
Cài đặt thư viện quét mã QR:
Prompt: Generate npm install command for 'react-qr-reader'. This library will be used for the QR code scanning feature.
Cấu hình Tailwind CSS:
Prompt: Generate commands to initialize tailwindcss and create tailwind.config.js and postcss.config.js. Then, show me the content for tailwind.config.js and the necessary directives for src/styles/index.css.
Giai đoạn 2: Xây dựng Lõi Hệ thống

<!-- Copilot, bây giờ hãy tạo các file hạ tầng cốt lõi. -->

2.1. Cấu hình Axios (src/api/apiClient.ts)
Prompt: Create an Axios instance in 'src/api/apiClient.ts'. It should have a baseURL from environment variables. Add a request interceptor that reads an auth token from Redux store or local storage and attaches it to the 'Authorization' header as a Bearer token. Also, add a response interceptor to handle 401 Unauthorized errors globally by dispatching a logout action.
2.2. Cấu hình Redux Store (src/app/store.ts)
Prompt: Setup the Redux Toolkit store in 'src/app/store.ts'. Configure it with reducers that we will create later: auth, news, and notifications. Export the RootState and AppDispatch types.
2.3. Cấu hình Điều hướng (src/routes/)
Tạo ProtectedRoute.tsx:
Prompt: Create a ProtectedRoute component in 'src/routes/ProtectedRoute.tsx'. It should check for a user's authentication status from the Redux auth slice. If the user is not authenticated, it should redirect them to the '/login' page.
Tạo AppRoutes.tsx:
Prompt: In 'src/routes/AppRoutes.tsx', set up the application's routing using React Router DOM. Define public routes for '/' (HomePage), '/login', and '/register'. Define protected routes inside a MainLayout for '/news', '/scan-qr', and '/notifications'. Use the ProtectedRoute component for these.
Giai đoạn 3: Xây dựng các Component Chung (src/components/common/)

<!-- Copilot, hãy tạo các component UI cơ bản có thể tái sử dụng. -->

Prompt: Generate the code for the following reusable components in 'src/components/common/' using Tailwind CSS and TypeScript. Add basic animations with Framer Motion.
Button.tsx: Should accept variants (primary, secondary), a loading state, and an icon.
Input.tsx: Should integrate with React Hook Form, showing error messages.
Card.tsx: A simple container component with a subtle shadow and hover effect.
Modal.tsx: A modal component that can be opened/closed with a prop, and includes an animated overlay.
Spinner.tsx: A simple loading spinner animation.
Giai đoạn 4: Phát triển Tính năng

<!-- Copilot, chúng ta sẽ xây dựng từng tính năng một. -->

4.1. Tính năng Xác thực (Login/Register)
Tạo authSlice.ts:
Prompt: Create the auth slice in 'src/features/auth/authSlice.ts' using Redux Toolkit's createSlice. The initial state should include user, token, and status (idle, loading, succeeded, failed). Create async thunks for 'loginUser' and 'registerUser' that make API calls using our apiClient.
Tạo trang LoginPage.tsx:
Prompt: Create the LoginPage component in 'src/pages/LoginPage.tsx'. Use React Hook Form for email and password fields with validation. On form submission, dispatch the 'loginUser' async thunk. Display loading and error states.
Tạo trang RegisterPage.tsx:
Prompt: Create the RegisterPage component, similar to LoginPage, but with additional fields and dispatching the 'registerUser' thunk.
4.2. Tính năng Xem Tin tức
Tạo newsSlice.ts:
Prompt: Create the news slice in 'src/features/news/newsSlice.ts'. The state should manage an array of news articles and a status. Create an async thunk 'fetchLatestNews' to get data from the API.
Tạo trang NewsPage.tsx:
Prompt: Create the NewsPage component in 'src/pages/NewsPage.tsx'. It should dispatch 'fetchLatestNews' on mount. Display a grid of 'Card' components for each news article. Use Framer Motion's 'staggerChildren' for an animated list effect. Handle loading and error states.
4.3. Tính năng Quét mã QR
Prompt: Create a component 'src/pages/QRScannerPage.tsx'. Use the 'react-qr-reader' library to implement a QR code scanner. The component should request camera permission. When a QR code is successfully scanned, display the result data in an alert or a modal.
4.4. Tính năng Nhận thông báo
Tạo notificationsSlice.ts:
Prompt: Create the notifications slice in 'src/features/notifications/notificationsSlice.ts'. The state should manage an array of notifications. Create an async thunk 'fetchNotifications'.
Tạo component NotificationBell.tsx:
Prompt: In 'src/components/layout/Navbar.tsx', create a 'NotificationBell' component. It should display a badge with the count of unread notifications. When clicked, it should open a dropdown list showing the latest notifications from the Redux store.
Giai đoạn 5: Hoàn thiện & Tối ưu

<!-- Copilot, hãy thêm các hiệu ứng cuối cùng để làm ứng dụng mượt mà hơn. -->

Prompt: Apply page transition animations to the entire application using Framer Motion's AnimatePresence in 'src/routes/AppRoutes.tsx'.
Prompt: Review all components and add 'whileHover' and 'whileTap' animations to all interactive elements like buttons and cards for a better user experience.
