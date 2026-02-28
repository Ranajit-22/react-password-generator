import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setlength] = useState(8);
  const [num, setnum] = useState(false);
  const [char, setchar] = useState(false);
  const [pass, setpass] = useState("");
  const Password = useRef(null);
  const passwordgen = useCallback(() => {
    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (num) str += "0123456789";
    if (char) str += "~!@#$%^&*()_[]/";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      password += str.charAt(char);
    }
    setpass(password);
  }, [length, num, char, setpass]);

  useEffect(() => {
    passwordgen();
  }, [length, num, char]);
  let copypassword = useCallback(() => {
    Password.current?.select();
    Password.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(pass);
  }, [pass]);

  return (
    <>
      <div className="w-screen h-screen bg-amber-300 flex justify-center">
        <div className="h-2/6 w-1/3 bg-blue-600 m-7 text-center  text-2xl rounded-2xl">
          <h6>passwordgenerator</h6>
          <div className=" w-auto h-auto flex justify-evenly m-1">
            <input
              className="w-full h-auto bg-amber-50 rounded-l-md"
              value={pass}
              ref={Password}
              readOnly
            />
            <button className=" w-fit bg-gray-500 rounded-r-xl text-lg" onClick={copypassword}>
              copy
            </button>
          </div>
          <div className="flex justify-evenly ">
            <div>
              <input
                type="range"
                min={6}
                max={100}
                value={length}
                onChange={(e) => {
                  setlength(e.target.value);
                }}
              ></input>
              <label>length:{length}</label>
            </div>

            <div>
              <input
                type="checkbox"
                id="checkbox"
                onChange={() => setchar((char) => !char)}
              ></input>
              <label htmlFor="checkbox">Char</label>
            </div>
            <div>
              <input
                type="checkbox"
                id="checkbox1"
                onChange={() => setnum((num) => !num)}
              ></input>
              <label htmlFor="checkbox1">Num</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
