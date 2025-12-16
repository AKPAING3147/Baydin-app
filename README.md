# Min Thein Kha Lat Htauk Baydin App (လက်ထောက်ဗေဒင်)

A modern, digital interpretation of the traditional **Min Thein Kha Lat Htauk Baydin** (Myanmar Astrology) application, built with **Next.js** and **Tailwind CSS**.

## 🌟 Features

- **Traditional Methodology**: Based on the popular "Lat Htauk Baydin" method by Saya Min Thein Kha.
- **Question Search**: Easily search through the list of predefined questions.
- **Interactive Number Grid**: A 9x9 grid for selecting your lucky number, now reimagined with a clean, minimalist design.
- **Instant Predictions**: Get immediate answers based on your question and selected number.
- **Responsive Design**: Fully optimized for mobile and desktop devices.
- **Dark Mode Support**: Seamlessly adapts to your system's theme preference.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Architecture**: Modular component design (QuestionList, NumberGrid, ResultDisplay)

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/AKPAING3147/Baydin-app.git
    cd baydin-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal) to view the app.

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.js      # Main layout entry
│   └── page.js        # Home page rendering the Baydin component
├── components/
│   ├── Baydin.jsx        # Main container component
│   ├── QuestionList.jsx  # Search & pagination for questions
│   ├── NumberGrid.jsx    # 9x9 number selection grid
│   └── ResultDisplay.jsx # Prediction result view
└── data/
    └── MinTheinKha.LatHtaukBayDin.json # Data source
```

## 👨‍💻 Author

**AKPAING**
- GitHub: [@AKPAING3147](https://github.com/AKPAING3147)

---

*Note: This application is for entertainment purposes, digitizing a traditional cultural practice.*
