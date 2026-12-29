
export const countToN = (target:number,seconds:number,onUpdate:any)=>{
    const durationMS = seconds * 1000;
    const startTime  = performance.now();

    function update(currentTime:number){
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / durationMS,1);
        const currVal = Math.floor(progress*target);
        onUpdate(currVal);
        if(progress<1){
            requestAnimationFrame(update);
        }
    }
    requestAnimationFrame(update);
}