      //logic for the passenger counter application
      let count = 0;
      let countEl = document.getElementById("count-el");
      let saveEl = document.getElementById("save-el");
    
      function increment() {
        count += 1;
        countEl.innerText = count;
      }

      function decrement() {
        count -= 1;
        countEl.innerText = count;
      }

      function save() {
        console.log("Count saved: " + count);
        saveEl.innerText += " "+ count + " - "
        countEl.innerText = 0;
        count = 0;
      }