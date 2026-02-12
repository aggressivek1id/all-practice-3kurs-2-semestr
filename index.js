const { useState } = React;
    function App() {
        const [count, setCount] = useState(0);
            
        const increment = () => setCount(count + 1);
        const decrement = () => setCount(count - 1);
        const reset = () => setCount(0);
            
        return (
            <div>
                <h1>Hello!</h1>
                <h2>Sup!</h2>
                    
                <table border="1">
                    <tr>
                        <th>Ф.И.О.</th>
                        <th>Адрес</th>
                    </tr>
                    <tr>
                        <td>Панова И.И.</td>
                        <td>Мира 6,21</td>
                    </tr>
                    <tr>
                        <td>Мишина В.П.</td>
                        <td>Победы 47,154</td>
                    </tr>
                    <tr>
                        <td>Новикова Е.Н.</td>
                        <td>Московская 23-4</td>
                    </tr>
                </table>
                    
                <h3>Счетчик</h3>
                <div>Текущее значение: {count}</div>
                    
                <div>
                    <button onClick={decrement}>-1</button>
                    <button onClick={reset}>Сброс</button>
                    <button onClick={increment}>+1</button>
                </div>
            </div>
        );
    }
ReactDOM.render(<App />, document.getElementById("app"));
