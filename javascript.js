let all = document.querySelector(".all");
let tl = document.querySelector(".tl");
let tr = document.querySelector(".tr");
let bl = document.querySelector(".bl");
let br = document.querySelector(".br");
let bc = document.querySelector(".bc");
let block = document.querySelector(".block");
let styles={
    all: "0px",
    tl: "0px",
    tr: "0px",
    bl: "0px",
    br: "0px",
    bc: "0"
}
all.addEventListener("input",()=>{    
    styles.all = all.value+"px";
    block.style.borderRadius = `${styles.all}`;
});
tl.addEventListener("input",()=>{    
    styles.tl = tl.value+"px";
    block.style.borderTopLeftRadius = `${styles.tl}`;
});
tr.addEventListener("input",()=>{    
    styles.tr = tr.value+"px";
    block.style.borderTopRightRadius = `${styles.tr}`;
});
bl.addEventListener("input",()=>{    
    styles.bl = bl.value+"px";
    block.style.borderBottomLeftRadius = `${styles.bl}`;
});
br.addEventListener("input",()=>{    
    styles.br = br.value+"px";
    block.style.borderBottomRightRadius = `${styles.br}`;
});
bc.addEventListener("input",()=>{
    styles.bc = bc.value;
    block.style.backgroundColor = `${styles.bc}`;
});