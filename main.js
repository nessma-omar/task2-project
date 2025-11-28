let score = 78;
let attendance = 82 ;
let cheatingFlag = false;

if (cheatingFlag) {
    console.log("النتيجه : مستبعد بسبب الغش");
    
} else if(attendance < 60){
    console.log("النتيجه : راسب بسبب انخفاض الحضور");
    
} else {
    if (score >=90 && score <=100) {
        console.log("الدرجة : A ");
        
    } else if(score >=80 && score <=89) {
        console.log("الدرجة : B ");
        
    } else if(score >=70 && score <=79) {
        console.log("الدرجة : C ");
        
    } else if(score >=60 && score <=69) {
        console.log("الدرجة : D ");
        
    } else {
        console.log("الدرجة : F ");
        
    }

if (score >= 70 && attendance >= 90 ){
    console.log("مؤهل للتميز الأكاديمي");
    
} 
}
