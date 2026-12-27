import { I18nextProvider } from "react-i18next";
import { AppRouter } from "./router/routes";
import i18n from "./app/i18n";
import { Provider } from "react-redux";
import store from "./app/store";

function App() {
  return (
    <div className="App">
      <I18nextProvider i18n={i18n}>
        <Provider store={store}>
          <AppRouter />
        </Provider>
      </I18nextProvider>
    </div>
  );
}
export default App;
