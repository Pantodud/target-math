async function __qbjs_run() {
/* global constants: */ const MAX_BTNS  =    128; const SCR_W  =    360; const SCR_H  =    640; 
/* shared variables: */ var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var helpOpen = 0; var helpPage = 0; var helpLines = QB.initArray([0], ''); var helpLineCount = 0; var hintStage = 0; var appMode = 0; var modePage = 0; var statusMsg = ''; var statusIsError = 0; var soundMuted = 0; var scoreTotal = 0; var solvedCount = 0; var retryOnFail = 0; var pendingToneFreq = 0; var pendingToneDur = 0; var pendingWinChime = 0; var poolNums = QB.initArray([0], 0); var poolUsed = QB.initArray([0], 0); var poolCount = 0; var targetNum = 0; var exprStr = ''; var exprTokens = QB.initArray([0], ''); var exprTokKind = QB.initArray([0], 0); var exprTokPool = QB.initArray([0], 0); var exprLen = 0; var roundSolved = 0; var hintText = ''; var savedPool = QB.initArray([0], 0); var savedPoolCount = 0; var savedTarget = 0; var savedHint = ''; var mathlerTarget = 0; var mathlerSecret = ''; var mathlerGuesses = QB.initArray([0], ''); var mathlerMarks = QB.initArray([0], 0); var mathlerCurRow = 0; var mathlerOver = 0; var mathlerWon = 0; var savedMathSecret = ''; var savedMathTarget = 0; var cageGrid = QB.initArray([0], 0); var cageSol = QB.initArray([0], 0); var cageId = QB.initArray([0], 0); var cageClue = QB.initArray([0], ''); var cageCount = 0; var cageSelR = 0; var cageSelC = 0; var crossShaded = QB.initArray([0], 0); var crossGrid = QB.initArray([0], 0); var crossSol = QB.initArray([0], 0); var crossRowClue = QB.initArray([0], 0); var crossColClue = QB.initArray([0], 0); var crossSelR = 0; var crossSelC = 0; var nonoSize = 0; var otherGrid = QB.initArray([0], 0); var otherSol = QB.initArray([0], 0); var otherRowClue = QB.initArray([0], ''); var otherColClue = QB.initArray([0], ''); var cellLocked = QB.initArray([0], 0); var magicGrid = QB.initArray([0], 0); var magicSol = QB.initArray([0], 0); var magicPool = QB.initArray([0], 0); var magicTarget = 0; var magicSelR = 0; var magicSelC = 0; var futoGrid = QB.initArray([0], 0); var futoSol = QB.initArray([0], 0); var futoHSign = QB.initArray([0], 0); var futoVSign = QB.initArray([0], 0); var futoSelR = 0; var futoSelC = 0; var pyrGrid = QB.initArray([0], 0); var pyrSol = QB.initArray([0], 0); var pyrSelR = 0; var pyrSelC = 0; var primeTarget = 0; var primeFactors = QB.initArray([0], 0); var primeCount = 0; var primeFactorGoal = 0; var primeList = QB.initArray([0], 0); var p250Index = 0; var p250Input = ''; var p250Streak = 0; var p250ListOpen = 0; var p250ListPage = 0; var evalSrc = ''; var evalPos = 0; var evalErr = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   helpOpen = 0;  /* INTEGER */ 
   helpPage = 0;  /* INTEGER */ 
   QB.resizeArray(helpLines, [{l: 1,u: 60}], '', false);  /* STRING */ 
   helpLineCount = 0;  /* INTEGER */ 
   hintStage = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   modePage = 0;  /* INTEGER */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   soundMuted = 0;  /* INTEGER */ 
   scoreTotal = 0;  /* LONG */ 
   solvedCount = 0;  /* LONG */ 
   retryOnFail = 0;  /* INTEGER */ 
   pendingToneFreq = 0;  /* INTEGER */ 
   pendingToneDur = 0;  /* INTEGER */ 
   pendingWinChime = 0;  /* INTEGER */ 
   QB.resizeArray(poolNums, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   QB.resizeArray(poolUsed, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   poolCount = 0;  /* INTEGER */ 
   targetNum = 0;  /* INTEGER */ 
   exprStr = '';  /* STRING */ 
   QB.resizeArray(exprTokens, [{l: 1,u: 20}], '', false);  /* STRING */ 
   QB.resizeArray(exprTokKind, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   QB.resizeArray(exprTokPool, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   exprLen = 0;  /* INTEGER */ 
   roundSolved = 0;  /* INTEGER */ 
   hintText = '';  /* STRING */ 
   QB.resizeArray(savedPool, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   savedPoolCount = 0;  /* INTEGER */ 
   savedTarget = 0;  /* INTEGER */ 
   savedHint = '';  /* STRING */ 
   mathlerTarget = 0;  /* INTEGER */ 
   mathlerSecret = '';  /* STRING */ 
   QB.resizeArray(mathlerGuesses, [{l: 1,u: 6}], '', false);  /* STRING */ 
   QB.resizeArray(mathlerMarks, [{l: 1,u: 6},{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   mathlerCurRow = 0;  /* INTEGER */ 
   mathlerOver = 0;  /* INTEGER */ 
   mathlerWon = 0;  /* INTEGER */ 
   savedMathSecret = '';  /* STRING */ 
   savedMathTarget = 0;  /* INTEGER */ 
   QB.resizeArray(cageGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageId, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageClue, [{l: 1,u: 16}], '', false);  /* STRING */ 
   cageCount = 0;  /* INTEGER */ 
   cageSelR = 0;  /* INTEGER */ cageSelC = 0;  /* INTEGER */ 
   QB.resizeArray(crossShaded, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossRowClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossColClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   crossSelR = 0;  /* INTEGER */ crossSelC = 0;  /* INTEGER */ 
   nonoSize = 0;  /* INTEGER */ 
   QB.resizeArray(otherGrid, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherSol, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherRowClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(otherColClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(cellLocked, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicGrid, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicSol, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicPool, [{l: 1,u: 9}], 0, false);  /* INTEGER */ 
   magicTarget = 0;  /* INTEGER */ 
   magicSelR = 0;  /* INTEGER */ magicSelC = 0;  /* INTEGER */ 
   QB.resizeArray(futoGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoHSign, [{l: 1,u: 4},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoVSign, [{l: 1,u: 3},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   futoSelR = 0;  /* INTEGER */ futoSelC = 0;  /* INTEGER */ 
   QB.resizeArray(pyrGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(pyrSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   pyrSelR = 0;  /* INTEGER */ pyrSelC = 0;  /* INTEGER */ 
   primeTarget = 0;  /* LONG */ 
   QB.resizeArray(primeFactors, [{l: 1,u: 12}], 0, false);  /* INTEGER */ 
   primeCount = 0;  /* INTEGER */ 
   primeFactorGoal = 0;  /* INTEGER */ 
   QB.resizeArray(primeList, [{l: 1,u: 250}], 0, false);  /* INTEGER */ 
   p250Index = 0;  /* INTEGER */ 
   p250Input = '';  /* STRING */ 
   p250Streak = 0;  /* INTEGER */ 
   p250ListOpen = 0;  /* INTEGER */ 
   p250ListPage = 0;  /* INTEGER */ 
   evalSrc = '';  /* STRING */ 
   evalPos = 0;  /* INTEGER */ 
   evalErr = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  SCR_W,    SCR_H,    32)));
   QB.sub__Title( "Target-Number Synthesis v2.3");
   appMode = Math.round(  1 );
   modePage = Math.round(  0 );
   soundMuted = Math.round(  0 );
   retryOnFail = Math.round(  1 );
   scoreTotal = Math.round(  0 );
   solvedCount = Math.round(  0 );
   pendingToneFreq = Math.round(  0 );
   pendingToneDur = Math.round(  0 );
   pendingWinChime = Math.round(  0 );
   await sub_InitCagePuzzle();
   await sub_InitCrossSumPuzzle();
   nonoSize = Math.round(  5 );
   await sub_InitOtherPuzzle();
   await sub_InitMagicPuzzle();
   await sub_InitFutoPuzzle();
   await sub_InitPyramidPuzzle();
   await sub_InitPrimePuzzle();
   await sub_BuildFirst250Primes();
   await sub_InitPrime250Mode();
   await sub_SetupMode(  1,    0);
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var hit = 0;  /* INTEGER */ 
   var ___v7958845 = 0; ___l8391097: do { if (QB.halted()) { return; }___v7958845++;   if (___v7958845 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v258527 = 0; ___l8651961: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v258527++;   if (___v258527 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            hit = Math.round(  0 );
            var ___v186622 = 0; ___l8756089: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v186622++;   if (___v186622 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     if (( helpOpen ==   0 &  p250ListOpen ==   0)  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    5))  ==  "HELP_"  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    10))  ==  "P250_LIST_" ) {
                        await sub_HandleClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                        hit = Math.round(  1 );
                        break ___l8756089;
                     }
                  }
               }
            } 
            if ( hit ==   0) {
               prevMb = Math.round(  mb );
            }
         }
         prevMb = Math.round(  mb );
      }
      await sub_DrawScreen();
      QB.sub__Display();
      await sub_FlushQueuedAudio();
   } while ((1));
}
async function sub_FlushQueuedAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
      pendingWinChime = Math.round(  0 );
      return;
   }
   if ( pendingWinChime > 0) {
      ___v7618082: { var ___v4500371 =  pendingWinChime; 
         if (___v4500371 ==  3) {___v4463069: { 
         await sub_EmitTone(  523,    70);
         pendingWinChime = Math.round(  2 );
         } } else if (___v4500371 ==  2) {___v2208747: { 
         await sub_EmitTone(  659,    70);
         pendingWinChime = Math.round(  1 );
         } } else if (___v4500371 ==  1) {___v3504795: { 
         await sub_EmitTone(  784,    110);
         pendingWinChime = Math.round(  0 );
       }  } } 
      return;
   }
   if ( pendingToneFreq > 0 &  pendingToneDur > 0) {
      await sub_EmitTone(  pendingToneFreq,    pendingToneDur);
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
   }
}
async function sub_SetupMode(m/*INTEGER*/,isRetry/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); isRetry = Math.round(isRetry); 
/* implicit variables: */ 
   appMode = Math.round(  m );
   statusIsError = Math.round(  0 );
   roundSolved = Math.round(  0 );
   hintStage = Math.round(  0 );
   exprLen = Math.round(  0 );
   exprStr = "";
   ___v4277296: { var ___v7892409 =  m; 
      if (___v7892409 ==  1) {___v3354446: { 
      if ( isRetry ==   1 &  savedPoolCount ==   4) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY 24: use all 4 numbers once.";
      } else {
         await sub_GenerateVerified24();
      }
      } } else if (___v7892409 ==  2) {___v802561: { 
      if ( isRetry ==   1 &  savedPoolCount ==   6) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Countdown: hit target.";
      } else {
         await sub_GenerateVerifiedCountdown();
      }
      } } else if (___v7892409 ==  3) {___v6294520: { 
      if ( isRetry ==   1 &  savedPoolCount ==   5) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Krypto: use all 5 cards once.";
      } else {
         await sub_GenerateVerifiedKrypto();
      }
      } } else if (___v7892409 ==  4) {___v684731: { 
      if ( isRetry ==   1 & (QB.func_Len(  savedMathSecret))  ==   6) {
         await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
         statusMsg = "RETRY Mathler: = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      } else {
         await sub_GenerateVerifiedMathler();
      }
      } } else if (___v7892409 ==  5) {___v1790833: { 
      if ( isRetry ==   0) {
         await sub_InitCagePuzzle();
      } else {
         await sub_ClearCageInputs();
      }
      statusMsg = "Cage: 1-4 per row/col, match clues.";
      } } else if (___v7892409 ==  6) {___v5017327: { 
      if ( isRetry ==   0) {
         await sub_InitCrossSumPuzzle();
      } else {
         await sub_ClearCrossSumInputs();
      }
      statusMsg = "CrossSum: match row & col sums.";
      } } else if (___v7892409 ==  7) {___v7578445: { 
      if ( isRetry ==   0) {
         await sub_InitOtherPuzzle();
      } else {
         await sub_ClearOtherInputs();
      }
      statusMsg = "NONOGRAM: fill cells to match clues.";
      } } else if (___v7892409 ==  8) {___v7548289: { 
      if ( isRetry ==   0) {
         await sub_InitMagicPuzzle();
      } else {
         await sub_ClearMagicInputs();
      }
      statusMsg = "MagicSq: rows/cols/diags = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))));
      } } else if (___v7892409 ==  9) {___v1554162: { 
      if ( isRetry ==   0) {
         await sub_InitFutoPuzzle();
      } else {
         await sub_ClearFutoInputs();
      }
      statusMsg = "Futoshiki: 1-4 row/col + < > signs.";
      } } else if (___v7892409 ==  10) {___v7165328: { 
      if ( isRetry ==   0) {
         await sub_InitPyramidPuzzle();
      } else {
         await sub_ClearPyramidInputs();
      }
      statusMsg = "Pyramid: each brick = sum below it.";
      } } else if (___v7892409 ==  11) {___v9320477: { 
      if ( isRetry ==   0) {
         await sub_InitPrimePuzzle();
      } else {
         await sub_ClearPrimeInputs();
      }
      statusMsg = "Primes: multiply primes to hit target.";
      } } else if (___v7892409 ==  12) {___v264089: { 
      if ( isRetry ==   0) {
         await sub_InitPrime250Mode();
      } else {
         p250Input = "";
      }
      statusMsg = "250Primes: enter Prime #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + ".";
    }  } } 
}
async function sub_InitCagePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var dr = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var dc = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var curId = 0;  /* INTEGER */ var nr = 0;  /* INTEGER */ var nc = 0;  /* INTEGER */ var dir = 0;  /* INTEGER */ var tries = 0;  /* INTEGER */ 
   var cellsR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellsC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellCnt = 0;  /* INTEGER */ 
   var sumV = 0;  /* INTEGER */ var prodV = 0;  /* INTEGER */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ var opPick = 0;  /* INTEGER */ 
   var ___v2061628 = 0; ___l2081079: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v2061628++;   if (___v2061628 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v8417702 = 0; ___l7700425: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v8417702++;   if (___v8417702 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v2226368 = 0; ___l239870: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2226368++;   if (___v2226368 % 100 == 0) { await QB.autoLimit(); }
      var ___v940402 = 0; ___l5782865: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v940402++;   if (___v940402 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(cageSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   QB.arrayValue(dr, [ 1]).value = Math.round(  - 1 );
   QB.arrayValue(dr, [ 2]).value = Math.round(  1 );
   QB.arrayValue(dr, [ 3]).value = Math.round(  0 );
   QB.arrayValue(dr, [ 4]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 1]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 2]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 3]).value = Math.round(  - 1 );
   QB.arrayValue(dc, [ 4]).value = Math.round(  1 );
   curId = Math.round(  0 );
   var ___v4291018 = 0; ___l4861712: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4291018++;   if (___v4291018 % 100 == 0) { await QB.autoLimit(); }
      var ___v3765416 = 0; ___l4298387: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3765416++;   if (___v3765416 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cageId, [ r ,   c]).value  ==   0) {
            curId = Math.round(  curId +  1 );
            QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  curId );
            cellCnt = Math.round(  1 );
            QB.arrayValue(cellsR, [ 1]).value = Math.round(  r );
            QB.arrayValue(cellsC, [ 1]).value = Math.round(  c );
            var targetSize = 0;  /* INTEGER */ 
            targetSize = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
            var ___v7904626 = 0; ___l3771922: for ( tries=  1; (1 > 0) ? ( tries <=  8) : ( tries >=  8);  tries+=1) { if (QB.halted()) { return; } ___v7904626++;   if (___v7904626 % 100 == 0) { await QB.autoLimit(); }
               if ( cellCnt >=  targetSize) {
                  break ___l3771922;
               }
               i = Math.round( (QB.func_Int( QB.func_Rnd() *  cellCnt))  +  1 );
               dir = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
               nr = Math.round( QB.arrayValue(cellsR, [ i]).value  + QB.arrayValue(dr, [ dir]).value );
               nc = Math.round( QB.arrayValue(cellsC, [ i]).value  + QB.arrayValue(dc, [ dir]).value );
               if ( nr >=  1 &  nr <=  4 &  nc >=  1 &  nc <=  4) {
                  if (QB.arrayValue(cageId, [ nr ,   nc]).value  ==   0) {
                     QB.arrayValue(cageId, [ nr ,   nc]).value = Math.round(  curId );
                     cellCnt = Math.round(  cellCnt +  1 );
                     QB.arrayValue(cellsR, [ cellCnt]).value = Math.round(  nr );
                     QB.arrayValue(cellsC, [ cellCnt]).value = Math.round(  nc );
                  }
               }
            } 
            sumV = Math.round(  0 );
            prodV = Math.round(  1 );
            minV = Math.round(  99 );
            maxV = Math.round(  0 );
            var ___v9984176 = 0; ___l4924849: for ( i=  1; (1 > 0) ? ( i <=  cellCnt) : ( i >=  cellCnt);  i+=1) { if (QB.halted()) { return; } ___v9984176++;   if (___v9984176 % 100 == 0) { await QB.autoLimit(); }
               t = Math.round( QB.arrayValue(cageSol, [QB.arrayValue(cellsR, [ i]).value  ,  QB.arrayValue(cellsC, [ i]).value]).value );
               sumV = Math.round(  sumV +  t );
               prodV = Math.round(  prodV *  t );
               if ( t < minV) {
                  minV = Math.round(  t );
               }
               if ( t > maxV) {
                  maxV = Math.round(  t );
               }
            } 
            if ( cellCnt ==   1) {
               QB.arrayValue(cageClue, [ curId]).value = (QB.func__Trim( (QB.func_Str(  sumV))));
            } else if ( cellCnt ==   2) {
               opPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
               if ( opPick ==   3 & ( maxV -  minV)  ==   0) {
                  opPick = Math.round(  1 );
               }
               ___v7140068: { var ___v3321208 =  opPick; 
                  if (___v3321208 ==  1) {___v6068621: { 
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
                  } } else if (___v3321208 ==  2) {___v2502565: { 
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
                  } } else { ___v416920: { 
                  QB.arrayValue(cageClue, [ curId]).value = "-"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))));
                }  } } 
            } else {
               if ( prodV <=  64 & (QB.func_Rnd() < 0.45) ) {
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
               } else {
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
               }
            }
         }
      } 
   } 
   cageCount = Math.round(  curId );
   cageSelR = Math.round(  1 );
   cageSelC = Math.round(  1 );
   await sub_ClearCageInputs();
}
async function sub_ClearCageInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var r2 = 0;  /* INTEGER */ var c2 = 0;  /* INTEGER */ var cnt = 0;  /* INTEGER */ 
   var ___v1145843 = 0; ___l4400297: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1145843++;   if (___v1145843 % 100 == 0) { await QB.autoLimit(); }
      var ___v7054295 = 0; ___l9197171: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7054295++;   if (___v7054295 % 100 == 0) { await QB.autoLimit(); }
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         cnt = Math.round(  0 );
         var ___v9363666 = 0; ___l6824597: for ( r2=  1; (1 > 0) ? ( r2 <=  4) : ( r2 >=  4);  r2+=1) { if (QB.halted()) { return; } ___v9363666++;   if (___v9363666 % 100 == 0) { await QB.autoLimit(); }
            var ___v7347714 = 0; ___l571532: for ( c2=  1; (1 > 0) ? ( c2 <=  4) : ( c2 >=  4);  c2+=1) { if (QB.halted()) { return; } ___v7347714++;   if (___v7347714 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r2 ,   c2]).value  ==   id) {
                  cnt = Math.round(  cnt +  1 );
               }
            } 
         } 
         if ( cnt ==   1) {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round( QB.arrayValue(cageSol, [ r ,   c]).value );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  1 );
         } else {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_InitCrossSumPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ var maskOk = 0;  /* INTEGER */ 
   var runLen = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var openR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openCnt = 0;  /* INTEGER */ 
   var stepsLeft = 0;  /* LONG */ 
   var ___v9001511 = 0; ___l5194827: for ( attempt=  1; (1 > 0) ? ( attempt <=  12) : ( attempt >=  12);  attempt+=1) { if (QB.halted()) { return; } ___v9001511++;   if (___v9001511 % 100 == 0) { await QB.autoLimit(); }
      var ___v7061948 = 0; ___l9912393: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7061948++;   if (___v7061948 % 100 == 0) { await QB.autoLimit(); }
         var ___v3192311 = 0; ___l5341676: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3192311++;   if (___v3192311 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      if (QB.func_Rnd() < 0.70) {
         QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.65) {
         QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      }
      maskOk = Math.round(  1 );
      var ___v5643408 = 0; ___l5945950: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5643408++;   if (___v5643408 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v8203767 = 0; ___l2050911: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8203767++;   if (___v8203767 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      var ___v751395 = 0; ___l7994101: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v751395++;   if (___v751395 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v4219595 = 0; ___l5469626: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4219595++;   if (___v4219595 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      if ( maskOk ==   1) {
         openCnt = Math.round(  0 );
         var ___v5289351 = 0; ___l3630700: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5289351++;   if (___v5289351 % 100 == 0) { await QB.autoLimit(); }
            var ___v8620775 = 0; ___l12494: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8620775++;   if (___v8620775 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
                  openCnt = Math.round(  openCnt +  1 );
                  QB.arrayValue(openR, [ openCnt]).value = Math.round(  r );
                  QB.arrayValue(openC, [ openCnt]).value = Math.round(  c );
               }
            } 
         } 
         if ( openCnt >=  4) {
            stepsLeft = Math.round(  4000 );
            ok = Math.round( (await func_FillCrossSol(  1,   openR ,   openC ,    openCnt,    stepsLeft)) );
            if ( ok ==   1) {
               break ___l5194827;
            }
         }
      }
   } 
   if ( ok !=   1) {
      var ___v6936111 = 0; ___l8837802: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6936111++;   if (___v6936111 % 100 == 0) { await QB.autoLimit(); }
         var ___v1766806 = 0; ___l5768017: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1766806++;   if (___v1766806 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      QB.arrayValue(crossSol, [ 1 ,   2]).value = Math.round(  8 );
      QB.arrayValue(crossSol, [ 1 ,   3]).value = Math.round(  9 );
      QB.arrayValue(crossSol, [ 2 ,   1]).value = Math.round(  3 );
      QB.arrayValue(crossSol, [ 2 ,   2]).value = Math.round(  4 );
      QB.arrayValue(crossSol, [ 2 ,   3]).value = Math.round(  5 );
      QB.arrayValue(crossSol, [ 2 ,   4]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 3 ,   2]).value = Math.round(  7 );
      QB.arrayValue(crossSol, [ 3 ,   3]).value = Math.round(  2 );
      QB.arrayValue(crossSol, [ 4 ,   3]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 4 ,   4]).value = Math.round(  3 );
   }
   var ___v177147 = 0; ___l661917: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v177147++;   if (___v177147 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(crossRowClue, [ r]).value = Math.round(  0 );
      QB.arrayValue(crossColClue, [ r]).value = Math.round(  0 );
   } 
   var ___v5276950 = 0; ___l2404772: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5276950++;   if (___v5276950 % 100 == 0) { await QB.autoLimit(); }
      var ___v835823 = 0; ___l2370255: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v835823++;   if (___v835823 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            QB.arrayValue(crossRowClue, [ r]).value = Math.round( QB.arrayValue(crossRowClue, [ r]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
            QB.arrayValue(crossColClue, [ c]).value = Math.round( QB.arrayValue(crossColClue, [ c]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
         }
      } 
   } 
   crossSelR = Math.round(  1 );
   crossSelC = Math.round(  1 );
   var ___v2811485 = 0; ___l5577668: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2811485++;   if (___v2811485 % 100 == 0) { await QB.autoLimit(); }
      var ___v3104646 = 0; ___l1106982: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3104646++;   if (___v3104646 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            crossSelR = Math.round(  r );
            crossSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function func_FillCrossSol(idx/*INTEGER*/,openR/*INTEGER*/,openC/*INTEGER*/,openCnt/*INTEGER*/,stepsLeft/*LONG*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); openCnt = Math.round(openCnt); stepsLeft = Math.round(stepsLeft); 
var FillCrossSol = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var digits = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   if ( stepsLeft <=  0) {
      FillCrossSol = Math.round(  0 );
      return FillCrossSol;
   }
   stepsLeft = Math.round(  stepsLeft -  1 );
   if ( idx > openCnt) {
      FillCrossSol = Math.round(  1 );
      return FillCrossSol;
   }
   var ___v3352955 = 0; ___l5834190: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v3352955++;   if (___v3352955 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(digits, [ i]).value = Math.round(  i );
   } 
   var ___v9076509 = 0; ___l8049467: for ( i=  9; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v9076509++;   if (___v9076509 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(digits, [ i]).value );
      QB.arrayValue(digits, [ i]).value = Math.round( QB.arrayValue(digits, [ j]).value );
      QB.arrayValue(digits, [ j]).value = Math.round(  t );
   } 
   r = Math.round( QB.arrayValue(openR, [ idx]).value );
   c = Math.round( QB.arrayValue(openC, [ idx]).value );
   var ___v6987420 = 0; ___l20651: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v6987420++;   if (___v6987420 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsValidCrossRunDigit(  r,    c,   QB.arrayValue(digits, [ i]).value))  ==   1) {
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round( QB.arrayValue(digits, [ i]).value );
         if ((await func_FillCrossSol(  idx +  1,   openR ,   openC ,    openCnt,    stepsLeft))  ==   1) {
            FillCrossSol = Math.round(  1 );
            return FillCrossSol;
         }
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
      }
   } 
   FillCrossSol = Math.round(  0 );
return FillCrossSol;
}
async function func_IsValidCrossRunDigit(r/*INTEGER*/,c/*INTEGER*/,v/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); c = Math.round(c); v = Math.round(v); 
var IsValidCrossRunDigit = null;
/* implicit variables: */ 
   var k = 0;  /* INTEGER */ 
   var ___v775949 = 0; ___l1064529: for ( k=  c -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v775949++;   if (___v775949 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l1064529;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v3185704 = 0; ___l5188442: for ( k=  c +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v3185704++;   if (___v3185704 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l5188442;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v4690394 = 0; ___l9864695: for ( k=  r -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v4690394++;   if (___v4690394 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l9864695;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v1584650 = 0; ___l5000285: for ( k=  r +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v1584650++;   if (___v1584650 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l5000285;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   IsValidCrossRunDigit = Math.round(  1 );
return IsValidCrossRunDigit;
}
async function sub_ClearCrossSumInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v8801410 = 0; ___l3664441: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8801410++;   if (___v8801410 % 100 == 0) { await QB.autoLimit(); }
      var ___v5268362 = 0; ___l8636476: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5268362++;   if (___v5268362 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_InitOtherPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rowHas = 0;  /* INTEGER */ var colHas = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   if ( nonoSize < 5 |  nonoSize > 10) {
      nonoSize = Math.round(  5 );
   }
   var ___v2115955 = 0; ___l1336448: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v2115955++;   if (___v2115955 % 100 == 0) { await QB.autoLimit(); }
      rowHas = Math.round(  0 );
      var ___v6549464 = 0; ___l2201141: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v6549464++;   if (___v6549464 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.58) {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  1 );
            rowHas = Math.round(  1 );
         } else {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  0 );
         }
      } 
      if ( rowHas ==   0) {
         QB.arrayValue(otherSol, [ r ,  (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1]).value = Math.round(  1 );
      }
   } 
   var ___v6697628 = 0; ___l4067850: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v6697628++;   if (___v6697628 % 100 == 0) { await QB.autoLimit(); }
      colHas = Math.round(  0 );
      var ___v5250342 = 0; ___l2628485: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v5250342++;   if (___v5250342 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
            colHas = Math.round(  1 );
         }
      } 
      if ( colHas ==   0) {
         QB.arrayValue(otherSol, [(QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 ,   c]).value = Math.round(  1 );
      }
   } 
   var ___v2197918 = 0; ___l516484: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v2197918++;   if (___v2197918 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherRowClue, [ r]).value = (await func_BuildRowClue(  r));
   } 
   var ___v9484401 = 0; ___l4089040: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v9484401++;   if (___v9484401 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherColClue, [ c]).value = (await func_BuildColClue(  c));
   } 
   await sub_ClearOtherInputs();
}
async function func_BuildRowClue(r/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); 
var BuildRowClue = null;
/* implicit variables: */ 
   var c = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v2887456 = 0; ___l4467139: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v2887456++;   if (___v2887456 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildRowClue =  outS;
return BuildRowClue;
}
async function func_BuildColClue(c/*INTEGER*/) {
if (QB.halted()) { return; }; c = Math.round(c); 
var BuildColClue = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v8937309 = 0; ___l6895915: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v8937309++;   if (___v8937309 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildColClue =  outS;
return BuildColClue;
}
async function sub_ClearOtherInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v7187261 = 0; ___l4987810: for ( r=  1; (1 > 0) ? ( r <=  10) : ( r >=  10);  r+=1) { if (QB.halted()) { return; } ___v7187261++;   if (___v7187261 % 100 == 0) { await QB.autoLimit(); }
      var ___v648251 = 0; ___l8911051: for ( c=  1; (1 > 0) ? ( c <=  10) : ( c >=  10);  c+=1) { if (QB.halted()) { return; } ___v648251++;   if (___v648251 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_SaveSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   savedPoolCount = Math.round(  poolCount );
   var ___v9699995 = 0; ___l9085941: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v9699995++;   if (___v9699995 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(savedPool, [ i]).value = Math.round( QB.arrayValue(poolNums, [ i]).value );
   } 
   savedTarget = Math.round(  targetNum );
   savedHint =  hintText;
}
async function sub_RestoreSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   poolCount = Math.round(  savedPoolCount );
   var ___v7291177 = 0; ___l9451462: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v7291177++;   if (___v7291177 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(savedPool, [ i]).value );
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  savedTarget );
   hintText =  savedHint;
}
async function sub_GenerateVerified24() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var sol = '';  /* STRING */ 
   var ___v5741209 = 0; ___l6864684: for ( attempt=  1; (1 > 0) ? ( attempt <=  80) : ( attempt >=  80);  attempt+=1) { if (QB.halted()) { return; } ___v5741209++;   if (___v5741209 % 100 == 0) { await QB.autoLimit(); }
      var ___v7956052 = 0; ___l5695494: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v7956052++;   if (___v7956052 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
      } 
      sol = (await func_Solve4ToTarget( QB.arrayValue(nums, [ 1]).value ,   QB.arrayValue(nums, [ 2]).value ,   QB.arrayValue(nums, [ 3]).value ,   QB.arrayValue(nums, [ 4]).value ,    24));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  4 );
         var ___v8370597 = 0; ___l9179139: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v8370597++;   if (___v8370597 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  24 );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 4 numbers once to make 24.";
         return;
      }
   } 
   poolCount = Math.round(  4 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  8 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  8 );
   var ___v1430109 = 0; ___l1589071: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v1430109++;   if (___v1430109 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  24 );
   hintText = "8 / (3 - 8 / 3)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 4 numbers once to make 24.";
}
async function sub_GenerateVerifiedCountdown() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var larges = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ 
   var p = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   QB.arrayValue(larges, [ 1]).value = Math.round(  25 );
   QB.arrayValue(larges, [ 2]).value = Math.round(  50 );
   QB.arrayValue(larges, [ 3]).value = Math.round(  75 );
   QB.arrayValue(larges, [ 4]).value = Math.round(  100 );
   var ___v7923240 = 0; ___l7792614: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v7923240++;   if (___v7923240 % 100 == 0) { await QB.autoLimit(); }
      var ___v1979094 = 0; ___l9251941: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v1979094++;   if (___v1979094 % 100 == 0) { await QB.autoLimit(); }
         j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
         t = Math.round( QB.arrayValue(larges, [ i]).value );
         QB.arrayValue(larges, [ i]).value = Math.round( QB.arrayValue(larges, [ j]).value );
         QB.arrayValue(larges, [ j]).value = Math.round(  t );
      } 
      var ___v4040863 = 0; ___l8032866: for ( i=  1; (1 > 0) ? ( i <=  2) : ( i >=  2);  i+=1) { if (QB.halted()) { return; } ___v4040863++;   if (___v4040863 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( QB.arrayValue(larges, [ i]).value );
      } 
      var ___v7628520 = 0; ___l2883936: for ( i=  3; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7628520++;   if (___v7628520 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  10))  +  1 );
      } 
      tgt = Math.round( (await func_BuildCountdownTarget( p ,    sol)) );
      if ( tgt >=  101 &  tgt <=  999) {
         poolCount = Math.round(  6 );
         var ___v203080 = 0; ___l3948357: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v203080++;   if (___v203080 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(p, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Hit target using any subset of tiles.";
         return;
      }
   } 
   poolCount = Math.round(  6 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  100 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  75 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  6 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  4 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 6]).value = Math.round(  1 );
   var ___v944915 = 0; ___l5171212: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v944915++;   if (___v944915 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  697 );
   hintText = "(100 + 75) * 4 - (6 / 2)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Hit target using any subset of tiles.";
}
async function func_BuildCountdownTarget(p/*INTEGER*/,solOut/*STRING*/) {
if (QB.halted()) { return; }; 
var BuildCountdownTarget = null;
/* implicit variables: */ 
   var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ 
   var op1 = 0;  /* INTEGER */ var op2 = 0;  /* INTEGER */ var op3 = 0;  /* INTEGER */ 
   var v = 0;  /* DOUBLE */ var e1 = '';  /* STRING */ var e2 = '';  /* STRING */ var e3 = '';  /* STRING */ 
   a = Math.round( QB.arrayValue(p, [ 1]).value );
   b = Math.round( QB.arrayValue(p, [ 2]).value );
   c = Math.round( QB.arrayValue(p, [ 3]).value );
   d = Math.round( QB.arrayValue(p, [(QB.func_Int( QB.func_Rnd() *  3))  +  4]).value );
   op1 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op2 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op3 = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   v = (await func_ApplyOp(  a,    b,    op1,    e1));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    c,    op2,    e2));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    d,    op3,    e3));
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001 &  v >=  101 &  v <=  999) {
      solOut = "("  +  e1 + " "  + (await func_OpSym(  op2))  + " "  + (QB.func__Trim( (QB.func_Str(  c))))  + ") "  + (await func_OpSym(  op3))  + " "  + (QB.func__Trim( (QB.func_Str(  d))));
      BuildCountdownTarget = Math.round( (QB.func_Int(  v +  0.5)) );
   } else {
      BuildCountdownTarget = Math.round(  0 );
   }
return BuildCountdownTarget;
}
async function func_ApplyOp(x/*DOUBLE*/,y/*DOUBLE*/,op/*INTEGER*/,desc/*STRING*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var ApplyOp = null;
/* implicit variables: */ 
   ___v758645: { var ___v5964503 =  op; 
      if (___v5964503 ==  1) {___v6192504: { 
      ApplyOp =  x +  y;
      desc = (await func_FormatNum(  x))  + "+"  + (await func_FormatNum(  y));
      } } else if (___v5964503 ==  2) {___v2317074: { 
      ApplyOp =  x -  y;
      desc = (await func_FormatNum(  x))  + "-"  + (await func_FormatNum(  y));
      } } else if (___v5964503 ==  3) {___v1039922: { 
      ApplyOp =  x *  y;
      desc = (await func_FormatNum(  x))  + "*"  + (await func_FormatNum(  y));
      } } else { ___v456704: { 
      if ((QB.func_Abs(  y))  < 0.0001) {
         ApplyOp =  -  1;
      } else {
         ApplyOp =  x /  y;
         desc = (await func_FormatNum(  x))  + "/"  + (await func_FormatNum(  y));
      }
    }  } } 
return ApplyOp;
}
async function func_OpSym(op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var OpSym = null;
/* implicit variables: */ 
   ___v5737305: { var ___v4825376 =  op; 
      if (___v4825376 ==  1) {___v5322685: { 
      OpSym = "+";
      } } else if (___v4825376 ==  2) {___v6478044: { 
      OpSym = "-";
      } } else if (___v4825376 ==  3) {___v2652470: { 
      OpSym = "*";
      } } else { ___v7082685: { 
      OpSym = "/";
    }  } } 
return OpSym;
}
async function sub_GenerateVerifiedKrypto() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 5}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   var vals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var ___v2966341 = 0; ___l9306567: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v2966341++;   if (___v2966341 % 100 == 0) { await QB.autoLimit(); }
      var ___v4896303 = 0; ___l367755: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v4896303++;   if (___v4896303 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  14))  +  1 );
         QB.arrayValue(vals, [ i]).value = QB.arrayValue(nums, [ i]).value;
         QB.arrayValue(exprs, [ i]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(nums, [ i]).value))));
      } 
      tgt = Math.round( (QB.func_Int( QB.func_Rnd() *  23))  +  3 );
      sol = (await func_FindExprRecursive( vals ,   exprs ,    5,    tgt));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  5 );
         var ___v8059413 = 0; ___l5487294: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v8059413++;   if (___v8059413 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 5 cards once to match target.";
         return;
      }
   } 
   poolCount = Math.round(  5 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  5 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  7 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  11 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  14 );
   var ___v3668516 = 0; ___l6682779: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v3668516++;   if (___v3668516 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  19 );
   hintText = "(14 / 7) * 5 + 11 - 2";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 5 cards once to match target.";
}
async function sub_GenerateVerifiedMathler() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var eq = '';  /* STRING */ var errF = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ 
   var ___v3420467 = 0; ___l8518798: for ( attempt=  1; (1 > 0) ? ( attempt <=  60) : ( attempt >=  60);  attempt+=1) { if (QB.halted()) { return; } ___v3420467++;   if (___v3420467 % 100 == 0) { await QB.autoLimit(); }
      op = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      ___v9618197: { var ___v9732918 =  op; 
         if (___v9732918 ==  1) {___v7869463: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "-"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v9732918 ==  2) {___v6269352: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "+"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v9732918 ==  3) {___v983626: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  18))  +  10 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "+"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else { ___v8973983: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  19))  +  12 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "-"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
       }  } } 
      if ((QB.func_Len(  eq))  ==   6) {
         valRes = (await func_EvalExpression(  eq,    errF));
         if ( errF ==   0 & (QB.func_Abs(  valRes - (QB.func_Int(  valRes +  0.5))))  < 0.0001 &  valRes >=  1 &  valRes <=  99) {
            savedMathSecret =  eq;
            savedMathTarget = Math.round( (QB.func_Int(  valRes +  0.5)) );
            await sub_ResetMathlerBoard(  eq,    savedMathTarget);
            statusMsg = "Find 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
            return;
         }
      }
   } 
   savedMathSecret = "21-6/2";
   savedMathTarget = Math.round(  18 );
   await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
   statusMsg = "Find 6-char equation = 18";
}
async function sub_ResetMathlerBoard(sec/*STRING*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; tgt = Math.round(tgt); 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   mathlerSecret =  sec;
   mathlerTarget = Math.round(  tgt );
   mathlerCurRow = Math.round(  1 );
   mathlerOver = Math.round(  0 );
   mathlerWon = Math.round(  0 );
   var ___v3913807 = 0; ___l2978375: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v3913807++;   if (___v3913807 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerGuesses, [ r]).value = "";
      var ___v8755527 = 0; ___l1636685: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v8755527++;   if (___v8755527 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(mathlerMarks, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function func_Solve4ToTarget(n1/*INTEGER*/,n2/*INTEGER*/,n3/*INTEGER*/,n4/*INTEGER*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; n1 = Math.round(n1); n2 = Math.round(n2); n3 = Math.round(n3); n4 = Math.round(n4); tgt = Math.round(tgt); 
var Solve4ToTarget = null;
/* implicit variables: */ 
   var vals = QB.initArray([{l: 1,u: 4}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 4}], '');  /* STRING */ 
   QB.arrayValue(vals, [ 1]).value =  n1;
   QB.arrayValue(exprs, [ 1]).value = (QB.func__Trim( (QB.func_Str(  n1))));
   QB.arrayValue(vals, [ 2]).value =  n2;
   QB.arrayValue(exprs, [ 2]).value = (QB.func__Trim( (QB.func_Str(  n2))));
   QB.arrayValue(vals, [ 3]).value =  n3;
   QB.arrayValue(exprs, [ 3]).value = (QB.func__Trim( (QB.func_Str(  n3))));
   QB.arrayValue(vals, [ 4]).value =  n4;
   QB.arrayValue(exprs, [ 4]).value = (QB.func__Trim( (QB.func_Str(  n4))));
   Solve4ToTarget = (await func_FindExprRecursive( vals ,   exprs ,    4,    tgt));
return Solve4ToTarget;
}
async function func_FindExprRecursive(vals/*DOUBLE*/,exprs/*STRING*/,cnt/*INTEGER*/,tgt/*DOUBLE*/) {
if (QB.halted()) { return; }; cnt = Math.round(cnt); 
var FindExprRecursive = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var nextVals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var nextExprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var resVal = 0;  /* DOUBLE */ var resExpr = '';  /* STRING */ var subSol = '';  /* STRING */ 
   var aStr = '';  /* STRING */ var bStr = '';  /* STRING */ 
   if ( cnt ==   1) {
      if ((QB.func_Abs( QB.arrayValue(vals, [ 1]).value  -  tgt))  < 0.0001) {
         FindExprRecursive = QB.arrayValue(exprs, [ 1]).value;
      } else {
         FindExprRecursive = "";
      }
      return FindExprRecursive;
   }
   var ___v780713 = 0; ___l911574: for ( i=  1; (1 > 0) ? ( i <=  cnt) : ( i >=  cnt);  i+=1) { if (QB.halted()) { return; } ___v780713++;   if (___v780713 % 100 == 0) { await QB.autoLimit(); }
      var ___v54749 = 0; ___l1536456: for ( j=  1; (1 > 0) ? ( j <=  cnt) : ( j >=  cnt);  j+=1) { if (QB.halted()) { return; } ___v54749++;   if (___v54749 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   j) {
            idx = Math.round(  0 );
            var ___v7947339 = 0; ___l6518304: for ( k=  1; (1 > 0) ? ( k <=  cnt) : ( k >=  cnt);  k+=1) { if (QB.halted()) { return; } ___v7947339++;   if (___v7947339 % 100 == 0) { await QB.autoLimit(); }
               if ( k !=   i &  k !=   j) {
                  idx = Math.round(  idx +  1 );
                  QB.arrayValue(nextVals, [ idx]).value = QB.arrayValue(vals, [ k]).value;
                  QB.arrayValue(nextExprs, [ idx]).value = QB.arrayValue(exprs, [ k]).value;
               }
            } 
            if ((QB.func_InStr( QB.arrayValue(exprs, [ i]).value ,   " "))  > 0) {
               aStr = "("  + QB.arrayValue(exprs, [ i]).value  + ")";
            } else {
               aStr = QB.arrayValue(exprs, [ i]).value;
            }
            if ((QB.func_InStr( QB.arrayValue(exprs, [ j]).value ,   " "))  > 0) {
               bStr = "("  + QB.arrayValue(exprs, [ j]).value  + ")";
            } else {
               bStr = QB.arrayValue(exprs, [ j]).value;
            }
            var ___v3817082 = 0; ___l576128: for ( op=  1; (1 > 0) ? ( op <=  4) : ( op >=  4);  op+=1) { if (QB.halted()) { return; } ___v3817082++;   if (___v3817082 % 100 == 0) { await QB.autoLimit(); }
               if (( op ==   1 |  op ==   3)  &  i > j) {
               } else {
                  resVal = (await func_EvalPair( QB.arrayValue(vals, [ i]).value ,   QB.arrayValue(vals, [ j]).value ,    op));
                  if ( resVal > - 99999) {
                     resExpr =  aStr + " "  + (await func_OpSym(  op))  + " "  +  bStr;
                     QB.arrayValue(nextVals, [ cnt -  1]).value =  resVal;
                     QB.arrayValue(nextExprs, [ cnt -  1]).value =  resExpr;
                     subSol = (await func_FindExprRecursive( nextVals ,   nextExprs ,    cnt -  1,    tgt));
                     if ((QB.func_Len(  subSol))  > 0) {
                        FindExprRecursive =  subSol;
                        return FindExprRecursive;
                     }
                  }
               }
            } 
         }
      } 
   } 
   FindExprRecursive = "";
return FindExprRecursive;
}
async function func_EvalPair(a/*DOUBLE*/,b/*DOUBLE*/,op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var EvalPair = null;
/* implicit variables: */ 
   ___v5172598: { var ___v5087261 =  op; 
      if (___v5087261 ==  1) {___v2603966: { 
      EvalPair =  a +  b;
      } } else if (___v5087261 ==  2) {___v9122728: { 
      EvalPair =  a -  b;
      } } else if (___v5087261 ==  3) {___v7502844: { 
      EvalPair =  a *  b;
      } } else { ___v5428290: { 
      if ((QB.func_Abs(  b))  < 0.0001) {
         EvalPair =  -  100000;
      } else {
         EvalPair =  a /  b;
      }
    }  } } 
return EvalPair;
}
async function func_ExtractFirstStep(sol/*STRING*/) {
if (QB.halted()) { return; }; 
var ExtractFirstStep = null;
/* implicit variables: */ 
   var openPos = 0;  /* INTEGER */ var closePos = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var chunk = '';  /* STRING */ var errF = 0;  /* INTEGER */ var v = 0;  /* DOUBLE */ 
   openPos = Math.round(  0 );
   closePos = Math.round(  0 );
   var ___v3967901 = 0; ___l1829566: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v3967901++;   if (___v3967901 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Mid(  sol,    i,    1))  ==  "(" ) {
         openPos = Math.round(  i );
      } else if ((QB.func_Mid(  sol,    i,    1))  ==  ")"  &  openPos > 0) {
         closePos = Math.round(  i );
         break ___l1829566;
      }
   } 
   if ( openPos > 0 &  closePos > openPos) {
      chunk = (QB.func_Mid(  sol,    openPos +  1,    closePos -  openPos -  1));
   } else {
      var spCount = 0;  /* INTEGER */ var cutPos = 0;  /* INTEGER */ 
      spCount = Math.round(  0 );
      cutPos = Math.round( (QB.func_Len(  sol)) );
      var ___v1930358 = 0; ___l7901406: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v1930358++;   if (___v1930358 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  sol,    i,    1))  ==  " " ) {
            spCount = Math.round(  spCount +  1 );
            if ( spCount ==   3) {
               cutPos = Math.round(  i -  1 );
               break ___l7901406;
            }
         }
      } 
      chunk = (QB.func_Left(  sol,    cutPos));
   }
   v = (await func_EvalExpression(  chunk,    errF));
   if ( errF ==   0) {
      ExtractFirstStep =  chunk + " = "  + (await func_FormatNum(  v));
   } else {
      ExtractFirstStep =  chunk;
   }
return ExtractFirstStep;
}
async function sub_HandleClick(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var idx = 0;  /* INTEGER */ var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var p = 0;  /* INTEGER */ 
   var pageSize = 0;  /* INTEGER */ var maxPage = 0;  /* INTEGER */ 
   var hPickRow = 0;  /* INTEGER */ var hIdx = 0;  /* INTEGER */ var hCell = 0;  /* INTEGER */ var hLine = '';  /* STRING */ 
   var openParens = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ 
   ___v8546084: { var ___v1730100 =  act; 
      if (___v1730100 == "PAGE") {___v3827503: { 
      modePage = Math.round( ( modePage +  1)  %  3 );
      await sub_QueueTone(  500,    35);
      } } else if (___v1730100 == "MODE") {___v7670135: { 
      await sub_QueueTone(  520,    45);
      await sub_SetupMode( (QB.func_Val(  prm)) ,    0);
      } } else if (___v1730100 == "SOUND") {___v6456569: { 
      soundMuted = Math.round(  1 -  soundMuted );
      } } else if (___v1730100 == "RETRY_TOGGLE") {___v1029273: { 
      retryOnFail = Math.round(  1 -  retryOnFail );
      statusIsError = Math.round(  0 );
      if ( retryOnFail ==   1) {
         statusMsg = "Fail mode: RETRY same puzzle.";
      } else {
         statusMsg = "Fail mode: NEW puzzle on miss.";
      }
      } } else if (___v1730100 == "NEW") {___v8890142: { 
      await sub_QueueTone(  620,    50);
      await sub_SetupMode(  appMode,    0);
      } } else if (___v1730100 == "HINT") {___v7445595: { 
      statusIsError = Math.round(  0 );
      if ( appMode ==   4) {
         if ( mathlerOver ==   1) {
            return;
         }
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    2));
            statusMsg = "Hint 1: filled first 2 (HNT=more)";
            await sub_QueueTone(  640,    35);
         } else if ( hintStage ==   1) {
            hintStage = Math.round(  2 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    4));
            statusMsg = "Hint 2: filled first 4 (HNT=full)";
            await sub_QueueTone(  700,    35);
         } else {
            hintStage = Math.round(  3 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value =  mathlerSecret;
            statusMsg = "Hint 3: "  +  mathlerSecret + " (tap SUBMIT)";
            await sub_QueueTone(  760,    45);
         }
      } else if ( appMode ==   5) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v5849231 = 0; ___l4740053: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v5849231++;   if (___v5849231 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(cageGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(cageGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   6) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v2392601 = 0; ___l7919037: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v2392601++;   if (___v2392601 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               if (QB.arrayValue(crossShaded, [ hIdx ,   hCell]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value );
                  QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value))));
               }
            } else {
               if (QB.arrayValue(crossShaded, [ hCell ,   hIdx]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value );
                  QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value))));
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   7) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 );
         hLine = "";
         var ___v4478737 = 0; ___l6297959: for ( hCell=  1; (1 > 0) ? ( hCell <=  nonoSize) : ( hCell >=  nonoSize);  hCell+=1) { if (QB.halted()) { return; } ___v4478737++;   if (___v4478737 % 100 == 0) { await QB.autoLimit(); }
            if ( hPickRow) {
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hIdx ,   hCell]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            } else {
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hCell ,   hIdx]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   8) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
         hLine = "";
         var ___v7016160 = 0; ___l4620852: for ( hCell=  1; (1 > 0) ? ( hCell <=  3) : ( hCell >=  3);  hCell+=1) { if (QB.halted()) { return; } ___v7016160++;   if (___v7016160 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(magicGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(magicGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   9) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v8712834 = 0; ___l740272: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v8712834++;   if (___v8712834 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(futoGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(futoGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   10) {
         hintStage = Math.round(  hintStage +  1 );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v8721666 = 0; ___l1735456: for ( hCell=  1; (1 > 0) ? ( hCell <=  hIdx) : ( hCell >=  hIdx);  hCell+=1) { if (QB.halted()) { return; } ___v8721666++;   if (___v8721666 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            QB.arrayValue(pyrGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value );
            QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
            hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value))));
         } 
         statusMsg = "Row "  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
      } else if ( appMode ==   11) {
         hintStage = Math.round(  hintStage +  1 );
         var remVal = 0;  /* LONG */ var dTry = 0;  /* INTEGER */ var curP = 0;  /* LONG */ 
         curP = Math.round(  1 );
         var ___v6450081 = 0; ___l8975805: for ( hCell=  1; (1 > 0) ? ( hCell <=  primeCount) : ( hCell >=  primeCount);  hCell+=1) { if (QB.halted()) { return; } ___v6450081++;   if (___v6450081 % 100 == 0) { await QB.autoLimit(); }
            curP = Math.round(  curP * QB.arrayValue(primeFactors, [ hCell]).value );
         } 
         if (( primeTarget %  curP)  ==   0 &  curP < primeTarget) {
            remVal = Math.round(   QB.func_Fix(QB.func_Cint(primeTarget ) / QB.func_Cint(   curP)) );
         } else {
            await sub_ClearPrimeInputs();
            remVal = Math.round(  primeTarget );
         }
         var ___v9846155 = 0; ___l3692169: for ( dTry=  2; (1 > 0) ? ( dTry <=  23) : ( dTry >=  23);  dTry+=1) { if (QB.halted()) { return; } ___v9846155++;   if (___v9846155 % 100 == 0) { await QB.autoLimit(); }
            if (( remVal %  dTry)  ==   0) {
               if ( primeCount < 12) {
                  primeCount = Math.round(  primeCount +  1 );
                  QB.arrayValue(primeFactors, [ primeCount]).value = Math.round(  dTry );
               }
               statusMsg = "Added prime factor: "  + (QB.func__Trim( (QB.func_Str(  dTry))));
               break ___l3692169;
            }
         } 
      } else if ( appMode ==   12) {
         statusMsg = "REVEAL: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
         p250Streak = Math.round(  0 );
         p250Input = "";
         if ( p250Index < 250) {
            p250Index = Math.round(  p250Index +  1 );
         }
         await sub_QueueTone(  520,    45);
      } else {
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            statusMsg = "Step 1: "  + (await func_ExtractFirstStep(  hintText))  + " (HINT=all)";
         } else {
            hintStage = Math.round(  2 );
            statusMsg = "FULL: "  +  hintText;
         }
      }
      } } else if (___v1730100 == "POOL") {___v7118450: { 
      if ( roundSolved ==   1) {
         return;
      }
      idx = Math.round( (QB.func_Val(  prm)) );
      if ( idx >=  1 &  idx <=  poolCount) {
         if (QB.arrayValue(poolUsed, [ idx]).value  ==   0 &  exprLen < 20) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Tap an operator before next number.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
            QB.arrayValue(poolUsed, [ idx]).value = Math.round(  1 );
            exprLen = Math.round(  exprLen +  1 );
            QB.arrayValue(exprTokens, [ exprLen]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ idx]).value))));
            QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  1 );
            QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  idx );
            statusIsError = Math.round(  0 );
            await sub_RebuildExprString();
            await sub_QueueTone(  680,    35);
         }
      }
      } } else if (___v1730100 == "OP") {___v9973806: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen < 20) {
         if ( prm ==  "(" ) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Add an operator before '('.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
         } else if ( prm ==  ")" ) {
            openParens = Math.round(  0 );
            var ___v2189555 = 0; ___l1766016: for ( k=  1; (1 > 0) ? ( k <=  exprLen) : ( k >=  exprLen);  k+=1) { if (QB.halted()) { return; } ___v2189555++;   if (___v2189555 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  "(" ) {
                  openParens = Math.round(  openParens +  1 );
               }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  ")" ) {
                  openParens = Math.round(  openParens -  1 );
               }
            } 
            if ( openParens <=  0 |  exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "No open '(' to close.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Close ')' after a number.";
               await sub_QueueTone(  220,    90);
               return;
            }
         } else {
            if ( exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "Start with a number or '('.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Cannot stack operators.";
               await sub_QueueTone(  220,    90);
               return;
            }
         }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value =  prm;
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         statusIsError = Math.round(  0 );
         await sub_RebuildExprString();
         await sub_QueueTone(  580,    35);
      }
      } } else if (___v1730100 == "BKSP") {___v2893428: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen > 0) {
         if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1) {
            QB.arrayValue(poolUsed, [QB.arrayValue(exprTokPool, [ exprLen]).value]).value = Math.round(  0 );
         }
         exprLen = Math.round(  exprLen -  1 );
         await sub_RebuildExprString();
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v1730100 == "CLR") {___v6733347: { 
      if ( roundSolved ==   1) {
         return;
      }
      await sub_ClearExpression();
      await sub_QueueTone(  340,    45);
      } } else if (___v1730100 == "CHECK") {___v1733975: { 
      if ( roundSolved ==   1) {
         await sub_SetupMode(  appMode,    0);
      } else {
         await sub_CheckSynthesisAnswer();
      }
      } } else if (___v1730100 == "MKEY") {___v4045932: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  < 6) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value  +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v1730100 == "MBKSP") {___v4543535: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  > 0) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value ,   (QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v1730100 == "MSUBMIT") {___v2625311: { 
      if ( mathlerOver ==   1) {
         await sub_SetupMode(  4,    retryOnFail);
      } else {
         await sub_SubmitMathlerGuess();
      }
      } } else if (___v1730100 == "CAGE_SEL") {___v4031227: { 
      p = Math.round( (QB.func_Val(  prm)) );
      cageSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cageSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v1730100 == "CAGE_NUM") {___v9734744: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "CAGE_CLR") {___v2235397: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "CAGE_CHK") {___v7774821: { 
      await sub_VerifyCageSolution();
      } } else if (___v1730100 == "CROSS_SEL") {___v6407404: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      c = Math.round(  p %  10 );
      if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
         crossSelR = Math.round(  r );
         crossSelC = Math.round(  c );
         await sub_QueueTone(  640,    25);
      }
      } } else if (___v1730100 == "CROSS_NUM") {___v1632091: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "CROSS_CLR") {___v1965719: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "CROSS_CHK") {___v4816764: { 
      await sub_VerifyCrossSumSolution();
      } } else if (___v1730100 == "OTHER_CELL") {___v9082844: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) );
      c = Math.round(  p %  100 );
      if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round( (QB.arrayValue(otherGrid, [ r ,   c]).value  +  1)  %  3 );
         await sub_QueueTone(  660,    25);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Hint cell is locked.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "OTHER_CHK") {___v4701962: { 
      await sub_VerifyOtherSolution();
      } } else if (___v1730100 == "NONO_SIZE") {___v1967534: { 
      nonoSize = Math.round(  nonoSize +  1 );
      if ( nonoSize > 10) {
         nonoSize = Math.round(  5 );
      }
      await sub_InitOtherPuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "NONOGRAM "  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + ": match clues.";
      await sub_QueueTone(  580,    35);
      } } else if (___v1730100 == "MAGIC_SEL") {___v9677044: { 
      p = Math.round( (QB.func_Val(  prm)) );
      magicSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      magicSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v1730100 == "MAGIC_NUM") {___v2404838: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "MAGIC_CLR") {___v3527486: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "MAGIC_CHK") {___v1616451: { 
      await sub_VerifyMagicSolution();
      } } else if (___v1730100 == "FUTO_SEL") {___v4853829: { 
      p = Math.round( (QB.func_Val(  prm)) );
      futoSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      futoSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v1730100 == "FUTO_NUM") {___v7003877: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "FUTO_CLR") {___v1842183: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "FUTO_CHK") {___v2836908: { 
      await sub_VerifyFutoSolution();
      } } else if (___v1730100 == "PYR_SEL") {___v5198804: { 
      p = Math.round( (QB.func_Val(  prm)) );
      pyrSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      pyrSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v1730100 == "PYR_SET") {___v6449909: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "PYR_ADJ") {___v4561216: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  + (QB.func_Val(  prm)) );
         if (QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  < 0) {
            QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         }
         await sub_QueueTone(  680,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "PYR_CLR") {___v4008423: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1730100 == "PYR_CHK") {___v6198419: { 
      await sub_VerifyPyramidSolution();
      } } else if (___v1730100 == "PRIME_FAC") {___v2408583: { 
      primeFactorGoal = Math.round(  primeFactorGoal +  1 );
      if ( primeFactorGoal > 6) {
         primeFactorGoal = Math.round(  3 );
      }
      await sub_InitPrimePuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "Primes: factor into "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes.";
      await sub_QueueTone(  580,    35);
      } } else if (___v1730100 == "PRIME_ADD") {___v2312636: { 
      if ( primeCount < 12) {
         primeCount = Math.round(  primeCount +  1 );
         QB.arrayValue(primeFactors, [ primeCount]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v1730100 == "PRIME_BKSP") {___v6371840: { 
      if ( primeCount > 0) {
         primeCount = Math.round(  primeCount -  1 );
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v1730100 == "PRIME_CLR") {___v4755140: { 
      await sub_ClearPrimeInputs();
      await sub_QueueTone(  340,    45);
      } } else if (___v1730100 == "PRIME_CHK") {___v2297502: { 
      await sub_VerifyPrimeSolution();
      } } else if (___v1730100 == "P250_DIG") {___v8468634: { 
      if ((QB.func_Len(  p250Input))  < 4) {
         p250Input =  p250Input +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v1730100 == "P250_BKSP") {___v2935582: { 
      if ((QB.func_Len(  p250Input))  > 0) {
         p250Input = (QB.func_Left(  p250Input,   (QB.func_Len(  p250Input))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v1730100 == "P250_REV") {___v2468699: { 
      statusIsError = Math.round(  0 );
      statusMsg = "REVEALED: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
      p250Streak = Math.round(  0 );
      p250Input = "";
      if ( p250Index < 250) {
         p250Index = Math.round(  p250Index +  1 );
      }
      await sub_QueueTone(  520,    45);
      } } else if (___v1730100 == "P250_RST") {___v9442470: { 
      await sub_InitPrime250Mode();
      statusIsError = Math.round(  0 );
      statusMsg = "Reset to Prime #1 (enter 2).";
      await sub_QueueTone(  440,    40);
      } } else if (___v1730100 == "P250_CHK") {___v8676795: { 
      await sub_VerifyPrime250Entry();
      } } else if (___v1730100 == "P250_LIST_OPEN") {___v9881901: { 
      p250ListOpen = Math.round(  1 );
      p250ListPage = Math.round(  QB.func_Fix(QB.func_Cint(( p250Index -  1)  ) / QB.func_Cint(   50)) );
      await sub_QueueTone(  600,    35);
      } } else if (___v1730100 == "P250_LIST_PREV") {___v1417342: { 
      if ( p250ListPage > 0) {
         p250ListPage = Math.round(  p250ListPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v1730100 == "P250_LIST_NEXT") {___v5733747: { 
      if ( p250ListPage < 4) {
         p250ListPage = Math.round(  p250ListPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v1730100 == "P250_LIST_CLOSE") {___v2891342: { 
      p250ListOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
      } } else if (___v1730100 == "HELP_OPEN") {___v473124: { 
      helpOpen = Math.round(  1 );
      helpPage = Math.round(  0 );
      await sub_BuildModeHelpLines(  appMode);
      await sub_QueueTone(  600,    35);
      } } else if (___v1730100 == "HELP_PREV") {___v2439082: { 
      if ( helpPage > 0) {
         helpPage = Math.round(  helpPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v1730100 == "HELP_NEXT") {___v6782296: { 
      pageSize = Math.round(  14 );
      maxPage = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) );
      if ( helpPage < maxPage) {
         helpPage = Math.round(  helpPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v1730100 == "HELP_CLOSE") {___v9904389: { 
      helpOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
    }  } } 
}
async function sub_VerifyCageSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var clue = '';  /* STRING */ var opCh = '';  /* STRING */ var targetVal = 0;  /* LONG */ 
   var cellCnt = 0;  /* INTEGER */ var sumV = 0;  /* LONG */ var prodV = 0;  /* LONG */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v5912948 = 0; ___l1457909: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5912948++;   if (___v5912948 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v4377190 = 0; ___l9576030: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4377190++;   if (___v4377190 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l9576030;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l9576030;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l1457909;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5040234 = 0; ___l1977493: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5040234++;   if (___v5040234 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v6371393 = 0; ___l2636068: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6371393++;   if (___v6371393 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l2636068;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l1977493;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v1625748 = 0; ___l4971937: for ( id=  1; (1 > 0) ? ( id <=  cageCount) : ( id >=  cageCount);  id+=1) { if (QB.halted()) { return; } ___v1625748++;   if (___v1625748 % 100 == 0) { await QB.autoLimit(); }
         cellCnt = Math.round(  0 );
         sumV = Math.round(  0 );
         prodV = Math.round(  1 );
         minV = Math.round(  99 );
         maxV = Math.round(  0 );
         var ___v3380281 = 0; ___l8672981: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3380281++;   if (___v3380281 % 100 == 0) { await QB.autoLimit(); }
            var ___v4359067 = 0; ___l1086384: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4359067++;   if (___v4359067 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r ,   c]).value  ==   id) {
                  v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
                  cellCnt = Math.round(  cellCnt +  1 );
                  sumV = Math.round(  sumV +  v );
                  prodV = Math.round(  prodV *  v );
                  if ( v < minV) {
                     minV = Math.round(  v );
                  }
                  if ( v > maxV) {
                     maxV = Math.round(  v );
                  }
               }
            } 
         } 
         if ( cellCnt > 0) {
            clue = (QB.func__Trim( QB.arrayValue(cageClue, [ id]).value));
            opCh = (QB.func_Left(  clue,    1));
            if ( opCh ==  "+"  |  opCh ==  "*"  |  opCh ==  "-" ) {
               targetVal = Math.round( (QB.func_Val( (QB.func_Mid(  clue,    2,    10)))) );
               if ( opCh ==  "+"  &  sumV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got +"  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               } else if ( opCh ==  "*"  &  prodV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got *"  + (QB.func__Trim( (QB.func_Str(  prodV))))  + ".";
               } else if ( opCh ==  "-"  & ( cellCnt !=   2 | ( maxV -  minV)  !=   targetVal) ) {
                  failReason = "Cage "  +  clue + " got -"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))))  + ".";
               }
            } else {
               targetVal = Math.round( (QB.func_Val(  clue)) );
               if ( cellCnt !=   1 |  sumV !=   targetVal) {
                  failReason = "Cell "  +  clue + " got "  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               }
            }
         }
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l4971937;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      if ( roundSolved ==   0) {
         roundSolved = Math.round(  1 );
         ptsEarned = Math.round(  150 - ( hintStage *  35) );
         if ( ptsEarned < 25) {
            ptsEarned = Math.round(  25 );
         }
         solvedCount = Math.round(  solvedCount +  1 );
         scoreTotal = Math.round(  scoreTotal +  ptsEarned );
         statusIsError = Math.round(  0 );
         statusMsg = "CAGE SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
         await sub_QueueWinChime();
      } else {
         statusIsError = Math.round(  0 );
         statusMsg = "Already solved! Tap NEW for next.";
      }
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitCagePuzzle();
      }
   }
}
async function sub_VerifyCrossSumSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var rowSum = 0;  /* LONG */ var colSum = 0;  /* LONG */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   ok = Math.round(  1 );
   var ___v4860033 = 0; ___l9743044: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4860033++;   if (___v4860033 % 100 == 0) { await QB.autoLimit(); }
      rowSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v9595781 = 0; ___l5077304: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9595781++;   if (___v9595781 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            rowSum = Math.round(  rowSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( rowSum !=  QB.arrayValue(crossRowClue, [ r]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ___v9260966 = 0; ___l4904485: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9260966++;   if (___v9260966 % 100 == 0) { await QB.autoLimit(); }
      colSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v4638746 = 0; ___l4718744: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4638746++;   if (___v4638746 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            colSum = Math.round(  colSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( colSum !=  QB.arrayValue(crossColClue, [ c]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( ok ==   1) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "CROSSSUM SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Sums mismatch -> RETRY.";
      } else {
         statusMsg = "Sums mismatch -> NEW.";
         await sub_InitCrossSumPuzzle();
      }
   }
}
async function sub_VerifyOtherSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ var gVal = 0;  /* INTEGER */ var ptsEarned = 0;  /* LONG */ 
   ok = Math.round(  1 );
   var ___v3558788 = 0; ___l373733: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v3558788++;   if (___v3558788 % 100 == 0) { await QB.autoLimit(); }
      var ___v3519335 = 0; ___l2208580: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v3519335++;   if (___v3519335 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherGrid, [ r ,   c]).value  ==   1) {
            gVal = Math.round(  1 );
         } else {
            gVal = Math.round(  0 );
         }
         if ( gVal !=  QB.arrayValue(otherSol, [ r ,   c]).value ) {
            ok = Math.round(  0 );
         }
      } 
   } 
   if ( ok ==   1) {
      ptsEarned = Math.round(  120 + ( nonoSize -  5)  *  16 - ( hintStage *  25) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + " SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Grid mismatch -> RETRY.";
      } else {
         statusMsg = "Grid mismatch -> NEW.";
         await sub_InitOtherPuzzle();
      }
   }
}
async function sub_ClearExpression() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprLen = Math.round(  0 );
   exprStr = "";
   var ___v5285847 = 0; ___l2181673: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5285847++;   if (___v5285847 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
}
async function sub_RebuildExprString() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprStr = "";
   var ___v5278686 = 0; ___l8074766: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v5278686++;   if (___v5278686 % 100 == 0) { await QB.autoLimit(); }
      if ( i > 1) {
         exprStr =  exprStr + " ";
      }
      exprStr =  exprStr + QB.arrayValue(exprTokens, [ i]).value;
   } 
}
async function sub_CheckSynthesisAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var usedCount = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var errFlag = 0;  /* INTEGER */ 
   var openParens = 0;  /* INTEGER */ 
   if ( exprLen ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Build an expression first!";
      return;
   }
   usedCount = Math.round(  0 );
   var ___v7062382 = 0; ___l1329892: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v7062382++;   if (___v7062382 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(poolUsed, [ i]).value  ==   1) {
         usedCount = Math.round(  usedCount +  1 );
      }
   } 
   if ( appMode ==   1 &  usedCount < 4) {
      statusIsError = Math.round(  1 );
      statusMsg = "24 Game: use ALL 4 numbers.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if ( appMode ==   3 &  usedCount < 5) {
      statusIsError = Math.round(  1 );
      statusMsg = "Krypto: use ALL 5 cards.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
      openParens = Math.round(  0 );
      var ___v4748951 = 0; ___l7581586: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v4748951++;   if (___v4748951 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  "(" ) {
            openParens = Math.round(  openParens +  1 );
         }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  ")" ) {
            openParens = Math.round(  openParens -  1 );
         }
      } 
      var ___v3627774 = 0; ___l1446929: while ( openParens > 0 &  exprLen < 20) { if (QB.halted()) { return; }___v3627774++;   if (___v3627774 % 100 == 0) { await QB.autoLimit(); }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value = ")";
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         openParens = Math.round(  openParens -  1 );
      }
      await sub_RebuildExprString();
   }
   valRes = (await func_EvalExpression(  exprStr,    errFlag));
   if ( errFlag !=   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Invalid syntax or /0.";
      await sub_QueueTone(  200,    140);
      return;
   }
   var ptsEarned = 0;  /* LONG */ 
   if ((QB.func_Abs(  valRes -  targetNum))  < 0.0001) {
      if ( hintStage ==   0) {
         ptsEarned = Math.round(  100 );
      } else if ( hintStage ==   1) {
         ptsEarned = Math.round(  50 );
      } else {
         ptsEarned = Math.round(  25 );
      }
      roundSolved = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT! = "  + (QB.func__Trim( (QB.func_Str(  targetNum))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  240,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearExpression();
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> RETRY.";
      } else {
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> NEW.";
         await sub_SetupMode(  appMode,    0);
      }
   }
}
async function func_FormatNum(v/*DOUBLE*/) {
if (QB.halted()) { return; }; 
var FormatNum = null;
/* implicit variables: */ 
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001) {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v +  0.5))))));
   } else {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v *  100 +  0.5))  /  100))));
   }
return FormatNum;
}
async function sub_SubmitMathlerGuess() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var g = '';  /* STRING */ var errFlag = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ 
   var secUsed = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var chG = '';  /* STRING */ var chS = '';  /* STRING */ var exacts = 0;  /* INTEGER */ 
   g = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value;
   if ((QB.func_Len(  g))  !=   6) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter 6 characters first.";
      return;
   }
   valRes = (await func_EvalExpression(  g,    errFlag));
   if ( errFlag !=   0 | (QB.func_Abs(  valRes -  mathlerTarget))  > 0.0001) {
      statusIsError = Math.round(  1 );
      statusMsg = "Guess must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))))  + "!";
      await sub_QueueTone(  220,    120);
      return;
   }
   exacts = Math.round(  0 );
   var ___v5834549 = 0; ___l9635898: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v5834549++;   if (___v5834549 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  1 );
      QB.arrayValue(secUsed, [ i]).value = Math.round(  0 );
   } 
   var ___v1371793 = 0; ___l8944528: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v1371793++;   if (___v1371793 % 100 == 0) { await QB.autoLimit(); }
      chG = (QB.func_Mid(  g,    i,    1));
      chS = (QB.func_Mid(  mathlerSecret,    i,    1));
      if ( chG ==   chS) {
         QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  3 );
         QB.arrayValue(secUsed, [ i]).value = Math.round(  1 );
         exacts = Math.round(  exacts +  1 );
      }
   } 
   var ___v7293416 = 0; ___l8193392: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7293416++;   if (___v7293416 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value  ==   1) {
         chG = (QB.func_Mid(  g,    i,    1));
         var ___v365850 = 0; ___l5673885: for ( j=  1; (1 > 0) ? ( j <=  6) : ( j >=  6);  j+=1) { if (QB.halted()) { return; } ___v365850++;   if (___v365850 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(secUsed, [ j]).value  ==   0 & (QB.func_Mid(  mathlerSecret,    j,    1))  ==   chG) {
               QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  2 );
               QB.arrayValue(secUsed, [ j]).value = Math.round(  1 );
               break ___l5673885;
            }
         } 
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( exacts ==   6) {
      ptsEarned = Math.round( ( 7 -  mathlerCurRow)  *  25 );
      if ( hintStage ==   1 |  hintStage ==   2) {
         ptsEarned = Math.round(   QB.func_Fix(QB.func_Cint(ptsEarned ) / QB.func_Cint(   2)) );
      } else if ( hintStage >=  3) {
         ptsEarned = Math.round(  10 );
      }
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "SOLVED in "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else if ( mathlerCurRow >=  6) {
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  180,    200);
      if ( retryOnFail ==   1) {
         statusMsg = "Missed! Tap NEW MATHLER.";
      } else {
         statusMsg = "Missed "  +  mathlerSecret + " -> NEW.";
         await sub_SetupMode(  4,    0);
      }
   } else {
      mathlerCurRow = Math.round(  mathlerCurRow +  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Try "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6: Must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      await sub_QueueTone(  580,    50);
   }
}
async function sub_BuildModeHelpLines(m/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v1018251 = 0; ___l6164833: for ( i=  1; (1 > 0) ? ( i <=  60) : ( i >=  60);  i+=1) { if (QB.halted()) { return; } ___v1018251++;   if (___v1018251 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(helpLines, [ i]).value = "";
   } 
   helpLineCount = Math.round(  0 );
   ___v8894247: { var ___v4081900 =  m; 
      if (___v4081900 ==  1) {___v1822318: { 
      await sub_AddHelp( "24 GAME (Mode 1) - Overview");
      await sub_AddHelp( "Make exact 24 using ALL 4 tiles once.");
      await sub_AddHelp( "Board: TARGET box, formula bar, 4");
      await sub_AddHelp( "number tiles, ops row, CHECK button.");
      await sub_AddHelp( "Operands: +, -, *, /, ( ). * and /");
      await sub_AddHelp( "run before + and - unless grouped.");
      await sub_AddHelp( "Example: 3,3,8,8 -> 8/(3-8/3) = 24.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Tap tiles to spend (used dim).");
      await sub_AddHelp( "2. Tap operators/parens to build.");
      await sub_AddHelp( "3. BKSP refunds last; CLEAR resets.");
      await sub_AddHelp( "4. HINT shows a verified solution.");
      await sub_AddHelp( "5. Watch /0 or leftover tiles.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. RETRY replays same pool on miss.");
      await sub_AddHelp( "8. NEW deals a fresh 24 puzzle.");
      } } else if (___v4081900 ==  2) {___v2817770: { 
      await sub_AddHelp( "COUNTDOWN (Mode 2) - Overview");
      await sub_AddHelp( "Hit 3-digit target (101-999) using");
      await sub_AddHelp( "ANY subset of 6 tiles once each.");
      await sub_AddHelp( "Board: 2 large (25-100) + 4 small");
      await sub_AddHelp( "(1-10) tiles, formula bar, CHECK.");
      await sub_AddHelp( "Operands: +, -, *, / with ( ).");
      await sub_AddHelp( "Example: (100+75)*4-(6/2) = 697.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. You do NOT need all 6 tiles.");
      await sub_AddHelp( "2. Aim near target with large tiles.");
      await sub_AddHelp( "3. Fine-tune with small tiles.");
      await sub_AddHelp( "4. Avoid division remainders/errors.");
      await sub_AddHelp( "5. HINT shows a build path.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. FAIL:RETRY keeps same board.");
      await sub_AddHelp( "8. NEW generates a fresh target.");
      } } else if (___v4081900 ==  3) {___v4867425: { 
      await sub_AddHelp( "KRYPTO (Mode 3) - Overview");
      await sub_AddHelp( "Use ALL 5 cards (1-14) once with");
      await sub_AddHelp( "+, -, *, /, ( ) to match TARGET.");
      await sub_AddHelp( "Board: 2-row card pool, expr box,");
      await sub_AddHelp( "operator keys, BKSP/CLEAR/HINT.");
      await sub_AddHelp( "Operands: std precedence applies;");
      await sub_AddHelp( "parentheses override left-to-right.");
      await sub_AddHelp( "Example: (14/7)*5+11-2 = 19.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Spend all 5 cards before check.");
      await sub_AddHelp( "2. BKSP steps back one token.");
      await sub_AddHelp( "3. Check status bar for /0 warnings.");
      await sub_AddHelp( "4. HINT gives a target-area cue.");
      await sub_AddHelp( "5. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "6. RETRY/NEW follows top toggle.");
      } } else if (___v4081900 ==  4) {___v485427: { 
      await sub_AddHelp( "MATHLER (Mode 4) - Overview");
      await sub_AddHelp( "Wordle-style math: find 6-char");
      await sub_AddHelp( "equation for TARGET in 6 tries.");
      await sub_AddHelp( "Board: 6x6 grid + digit/op pad.");
      await sub_AddHelp( "Operands: *, /, +, - (no spaces).");
      await sub_AddHelp( "Every guess MUST equal TARGET.");
      await sub_AddHelp( "Example: 21-6/2 = 18 (6 chars).");
      await sub_AddHelp( "Tile colors (Pg 2)");
      await sub_AddHelp( "GREEN: exact char & exact slot.");
      await sub_AddHelp( "YELLOW: in secret, wrong slot");
      await sub_AddHelp( "(duplicates counted safely).");
      await sub_AddHelp( "GRAY: not in remaining slots.");
      await sub_AddHelp( "1. Type 6 chars, tap SUBMIT GUESS.");
      await sub_AddHelp( "2. HNT reveals first 2 chars.");
      await sub_AddHelp( "3. Faster solves earn more points.");
      await sub_AddHelp( "4. NEW MATHLER starts next round.");
      } } else if (___v4081900 ==  5) {___v7705518: { 
      await sub_AddHelp( "CAGE (Mode 5) - 4x4 KenKen");
      await sub_AddHelp( "Fill 4x4 grid with 1, 2, 3, 4");
      await sub_AddHelp( "so that every row and every column");
      await sub_AddHelp( "contains each digit once, while each");
      await sub_AddHelp( "grouped cage hits its math clue.");
      await sub_AddHelp( "Clues: + sum, * product, - diff.");
      await sub_AddHelp( "1. Tap a square to select it.");
      await sub_AddHelp( "2. Tap 1-4 to fill, or CLR to blank.");
      await sub_AddHelp( "3. HINT gives opening row values.");
      await sub_AddHelp( "4. CHECK CAGE awards +150 pts.");
      await sub_AddHelp( "5. Mismatch triggers RETRY or NEW.");
      } } else if (___v4081900 ==  6) {___v5697954: { 
      await sub_AddHelp( "CROSSSUM (Mode 6) - 4x4 Kakuro");
      await sub_AddHelp( "Fill open squares with 1-9 so each");
      await sub_AddHelp( "row and column adds up to its clue.");
      await sub_AddHelp( "1. Tap an unshaded cell (.).");
      await sub_AddHelp( "2. Pick 1-9 from the 2-row keypad.");
      await sub_AddHelp( "3. CLR clears the selected cell.");
      await sub_AddHelp( "4. HINT reveals Row 1 sum.");
      await sub_AddHelp( "5. CHECK SUMS awards +150 pts.");
      await sub_AddHelp( "6. Mismatch triggers RETRY or NEW.");
      } } else if (___v4081900 ==  8) {___v7137516: { 
      await sub_AddHelp( "MAGICSQ (Mode 8) - 3x3 Magic Square");
      await sub_AddHelp( "Place all 9 numbers from the pool");
      await sub_AddHelp( "so every row, column, and both");
      await sub_AddHelp( "main diagonals equal MAGIC SUM.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open cell to select it.");
      await sub_AddHelp( "2. Tap a number from the pool below.");
      await sub_AddHelp( "3. CLR blanks the selected cell.");
      await sub_AddHelp( "4. HINT locks a row or column.");
      await sub_AddHelp( "5. CHECK MAGIC awards +150 pts.");
      } } else if (___v4081900 ==  9) {___v3443221: { 
      await sub_AddHelp( "FUTOSHIKI (Mode 9) - 4x4 Inequalities");
      await sub_AddHelp( "Fill grid with 1-4 once per row and");
      await sub_AddHelp( "column while obeying < > ^ v signs.");
      await sub_AddHelp( "< or > compares left vs right cell.");
      await sub_AddHelp( "^ or v points toward smaller cell.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap a cell, then tap 1-4.");
      await sub_AddHelp( "2. CHECK FUTO awards +150 pts.");
      } } else if (___v4081900 ==  10) {___v2027935: { 
      await sub_AddHelp( "PYRAMID (Mode 10) - Sum Stack");
      await sub_AddHelp( "Each brick equals the sum of the");
      await sub_AddHelp( "two bricks directly underneath it.");
      await sub_AddHelp( "Green bricks are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open brick to select it.");
      await sub_AddHelp( "2. Tap 1-20 or +1/-1 to adjust.");
      await sub_AddHelp( "3. CHECK PYR awards +150 pts.");
      } } else if (___v4081900 ==  11) {___v5643302: { 
      await sub_AddHelp( "PRIMES (Mode 11) - Factorization");
      await sub_AddHelp( "Break TARGET into prime factors.");
      await sub_AddHelp( "1. Tap prime tiles (2,3,5,7,11,13)");
      await sub_AddHelp( "   to multiply toward TARGET.");
      await sub_AddHelp( "2. BKSP removes last factor.");
      await sub_AddHelp( "3. HINT reveals next prime factor.");
      await sub_AddHelp( "4. CHECK PRIMES awards +100 pts.");
      } } else if (___v4081900 ==  12) {___v1063681: { 
      await sub_AddHelp( "250PRIMES (Mode 12) - Prime Trainer");
      await sub_AddHelp( "Memorize the first 250 prime numbers");
      await sub_AddHelp( "(from #1 = 2 up to #250 = 1583).");
      await sub_AddHelp( "1. Type Prime #N using 0-9 keypad.");
      await sub_AddHelp( "2. Tap CHECK to verify & advance.");
      await sub_AddHelp( "3. Tap REVEAL anytime to see Prime #N");
      await sub_AddHelp( "   and step forward to the next prime.");
      await sub_AddHelp( "4. Tap LIST 250 to browse all 250.");
      await sub_AddHelp( "5. Tap RESET to restart at Prime #1.");
      } } else { ___v2878105: { 
      await sub_AddHelp( "NONOGRAM (Mode 7) - 10x10 Nonogram");
      await sub_AddHelp( "Edge clues show runs of filled (#)");
      await sub_AddHelp( "squares separated by hyphens (e.g.");
      await sub_AddHelp( "2-1 = group of 2, gap, group of 1).");
      await sub_AddHelp( "Tap cycles empty > # > X > empty.");
      await sub_AddHelp( "1. Start with largest runs.");
      await sub_AddHelp( "2. Cross-check rows & columns.");
      await sub_AddHelp( "3. CHECK GRID awards +120 pts.");
      await sub_AddHelp( "4. Mismatch triggers RETRY or NEW.");
    }  } } 
}
async function sub_AddHelp(txt/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( helpLineCount < 60) {
      helpLineCount = Math.round(  helpLineCount +  1 );
      QB.arrayValue(helpLines, [ helpLineCount]).value = (QB.func_Left(  txt,    40));
   }
}
async function sub_DrawHelpOverlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var pageSize = 0;  /* INTEGER */ var lineStep = 0;  /* INTEGER */ 
   var startIdx = 0;  /* INTEGER */ var endIdx = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ 
   var totalPages = 0;  /* INTEGER */ 
   pageSize = Math.round(  22 );
   lineStep = Math.round(  20 );
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  helpPage *  pageSize +  1 );
   endIdx = Math.round(  startIdx +  pageSize -  1 );
   if ( endIdx > helpLineCount) {
      endIdx = Math.round(  helpLineCount );
   }
   yPos = Math.round(  60 );
   var ___v9898074 = 0; ___l2583147: for ( i=  startIdx; (1 > 0) ? ( i <=  endIdx) : ( i >=  endIdx);  i+=1) { if (QB.halted()) { return; } ___v9898074++;   if (___v9898074 % 100 == 0) { await QB.autoLimit(); }
      if ( i ==   startIdx | (QB.func_Right( QB.arrayValue(helpLines, [ i]).value ,    5))  ==  "(Pg 2)" ) {
         QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
      } else {
         QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
      }
      QB.sub__PrintString( 16 ,   yPos,   QB.arrayValue(helpLines, [ i]).value);
      yPos = Math.round(  yPos +  lineStep );
   } 
   totalPages = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) +  1 );
   if ( totalPages < 1) {
      totalPages = Math.round(  1 );
   }
   if ( helpPage >=  totalPages) {
      helpPage = Math.round(  totalPages -  1 );
   }
   if ( helpPage < 0) {
      helpPage = Math.round(  0 );
   }
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 265 ,   550,   "Pg "  + (QB.func__Trim( (QB.func_Str(  helpPage +  1))))  + "/"  + (QB.func__Trim( (QB.func_Str(  totalPages)))));
   if ( helpPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "BACK" ,   "HELP_PREV" ,   "");
   }
   if ( endIdx < helpLineCount) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT PG" ,   "HELP_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "HELP_CLOSE" ,   "");
}
async function func_EvalExpression(src/*STRING*/,errOut/*INTEGER*/) {
if (QB.halted()) { return; }; errOut = Math.round(errOut); 
var EvalExpression = null;
/* implicit variables: */ 
   var clean = '';  /* STRING */ var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var res = 0;  /* DOUBLE */ 
   clean = "";
   var ___v5238442 = 0; ___l3038132: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  src))) : ( i >= (QB.func_Len(  src)));  i+=1) { if (QB.halted()) { return; } ___v5238442++;   if (___v5238442 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  src,    i,    1));
      if ( c !=  " " ) {
         clean =  clean +  c;
      }
   } 
   evalSrc =  clean;
   evalPos = Math.round(  1 );
   evalErr = Math.round(  0 );
   if ((QB.func_Len(  evalSrc))  ==   0) {
      errOut = Math.round(  1 );
      EvalExpression =  0;
      return EvalExpression;
   }
   res = await func_ParseExpr();
   if ( evalPos <= (QB.func_Len(  evalSrc)) ) {
      evalErr = Math.round(  1 );
   }
   errOut = Math.round(  evalErr );
   EvalExpression =  res;
return EvalExpression;
}
async function func_ParseExpr() {
if (QB.halted()) { return; }; 
var ParseExpr = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseTerm();
   var ___v7747551 = 0; ___l3151063: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v7747551++;   if (___v7747551 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "+"  |  op ==  "-" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseTerm();
         if ( op ==  "+" ) {
            leftVal =  leftVal +  rightVal;
         } else {
            leftVal =  leftVal -  rightVal;
         }
      } else {
         break ___l3151063;
      }
   }
   ParseExpr =  leftVal;
return ParseExpr;
}
async function func_ParseTerm() {
if (QB.halted()) { return; }; 
var ParseTerm = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseFactor();
   var ___v5341737 = 0; ___l3330035: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v5341737++;   if (___v5341737 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "*"  |  op ==  "/" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseFactor();
         if ( op ==  "*" ) {
            leftVal =  leftVal *  rightVal;
         } else {
            if ((QB.func_Abs(  rightVal))  < 0.0000001) {
               evalErr = Math.round(  1 );
               ParseTerm =  0;
               return ParseTerm;
            }
            leftVal =  leftVal /  rightVal;
         }
      } else {
         break ___l3330035;
      }
   }
   ParseTerm =  leftVal;
return ParseTerm;
}
async function func_ParseFactor() {
if (QB.halted()) { return; }; 
var ParseFactor = null;
/* implicit variables: */ 
   var ch = '';  /* STRING */ var numStr = '';  /* STRING */ var v = 0;  /* DOUBLE */ 
   if ( evalPos >(QB.func_Len(  evalSrc))  |  evalErr !=   0) {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
      return ParseFactor;
   }
   ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
   if ( ch ==  "(" ) {
      evalPos = Math.round(  evalPos +  1 );
      v = await func_ParseExpr();
      if ( evalPos >(QB.func_Len(  evalSrc))  | (QB.func_Mid(  evalSrc,    evalPos,    1))  !=  ")" ) {
         evalErr = Math.round(  1 );
         ParseFactor =  0;
         return ParseFactor;
      }
      evalPos = Math.round(  evalPos +  1 );
      ParseFactor =  v;
   } else if ( ch >= "0"  &  ch <= "9" ) {
      numStr = "";
      var ___v3799275 = 0; ___l2404166: while ( evalPos <= (QB.func_Len(  evalSrc))) { if (QB.halted()) { return; }___v3799275++;   if (___v3799275 % 100 == 0) { await QB.autoLimit(); }
         ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
         if ( ch >= "0"  &  ch <= "9" ) {
            numStr =  numStr +  ch;
            evalPos = Math.round(  evalPos +  1 );
         } else {
            break ___l2404166;
         }
      }
      ParseFactor = (QB.func_Val(  numStr));
   } else {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
   }
return ParseFactor;
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var btnBg = 0;  /* _UNSIGNED LONG */ var tx = 0;  /* INTEGER */ 
   var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   var sndLbl = '';  /* STRING */ var failLbl = '';  /* STRING */ var pgLbl = '';  /* STRING */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub_Line(false,  0 ,   0, false,  SCR_W ,   44,   (QB.func__RGB32(  16,    48,    102)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  16,    48,    102)));
   QB.sub__PrintString( 6 ,   14,   "P:"  + (QB.func__Trim( (QB.func_Str(  scoreTotal)))));
   await sub_RegisterBtn(  58,    8,    26,    28,   "?" ,   "HELP_OPEN" ,   "");
   if ( modePage ==   0) {
      pgLbl = "Pg2";
   } else if ( modePage ==   1) {
      pgLbl = "Pg3";
   } else {
      pgLbl = "Pg1";
   }
   await sub_RegisterBtn(  88,    8,    40,    28,    pgLbl,   "PAGE" ,   "");
   await sub_RegisterBtn(  88,    8,    40,    28,    pgLbl,   "PAGE" ,   "");
   if ( retryOnFail ==   1) {
      failLbl = "FAIL:RETRY";
   } else {
      failLbl = "FAIL:NEW";
   }
   await sub_RegisterBtn(  132,    8,    78,    28,    failLbl,   "RETRY_TOGGLE" ,   "");
   if ( soundMuted ==   1) {
      sndLbl = "SND:OFF";
   } else {
      sndLbl = "SND:ON";
   }
   await sub_RegisterBtn(  214,    8,    62,    28,    sndLbl,   "SOUND" ,   "");
   await sub_RegisterBtn(  280,    8,    74,    28,   "NEW" ,   "NEW" ,   "");
   if ( modePage ==   0) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "24 GAME" ,   "MODE" ,   "1");
      await sub_RegisterBtn(  95,    50,    82,    32,   "COUNTDN" ,   "MODE" ,   "2");
      await sub_RegisterBtn(  182,    50,    82,    32,   "KRYPTO" ,   "MODE" ,   "3");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MATHLER" ,   "MODE" ,   "4");
   } else if ( modePage ==   1) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "CAGE" ,   "MODE" ,   "5");
      await sub_RegisterBtn(  95,    50,    82,    32,   "CROSSSUM" ,   "MODE" ,   "6");
      await sub_RegisterBtn(  182,    50,    82,    32,   "NONOGRAM" ,   "MODE" ,   "7");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MAGICSQ" ,   "MODE" ,   "8");
   } else {
      await sub_RegisterBtn(  8,    50,    82,    32,   "FUTOSHIKI" ,   "MODE" ,   "9");
      await sub_RegisterBtn(  95,    50,    82,    32,   "PYRAMID" ,   "MODE" ,   "10");
      await sub_RegisterBtn(  182,    50,    82,    32,   "PRIMES" ,   "MODE" ,   "11");
      await sub_RegisterBtn(  269,    50,    83,    32,   "250PRIMES" ,   "MODE" ,   "12");
   }
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  138,    36,    36)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  30,    36,    48)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    218,    110)) );
   }
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,   (QB.func__RGB32(  72,    88,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   QB.sub__PrintString( 14 ,   94,   (QB.func_Left(  statusMsg,    41)));
   ___v5905885: { var ___v6241758 =  appMode; 
      if (___v6241758 ==  1 || ___v6241758 ==    2 || ___v6241758 ==    3) {___v5313772: { 
      await sub_DrawSynthesisUI();
      } } else if (___v6241758 ==  4) {___v3764306: { 
      await sub_DrawMathlerUI();
      } } else if (___v6241758 ==  5) {___v2765121: { 
      await sub_DrawCageUI();
      } } else if (___v6241758 ==  6) {___v9580423: { 
      await sub_DrawCrossSumUI();
      } } else if (___v6241758 ==  7) {___v7056271: { 
      await sub_DrawOtherUI();
      } } else if (___v6241758 ==  8) {___v2738469: { 
      await sub_DrawMagicUI();
      } } else if (___v6241758 ==  9) {___v5737650: { 
      await sub_DrawFutoUI();
      } } else if (___v6241758 ==  10) {___v3477778: { 
      await sub_DrawPyramidUI();
      } } else if (___v6241758 ==  11) {___v9419383: { 
      await sub_DrawPrimeUI();
      } } else if (___v6241758 ==  12) {___v5983606: { 
      await sub_DrawPrime250UI();
    }  } } 
   var ___v6204516 = 0; ___l7498822: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v6204516++;   if (___v6204516 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetBtnColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
   } 
   if ( helpOpen ==   1) {
      var helpBtnStart = 0;  /* INTEGER */ 
      helpBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawHelpOverlay();
      var ___v2208822 = 0; ___l9708406: for ( i=  helpBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v2208822++;   if (___v2208822 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "HELP_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
   if ( p250ListOpen ==   1) {
      var pListBtnStart = 0;  /* INTEGER */ 
      pListBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawPrime250Overlay();
      var ___v7392597 = 0; ___l46318: for ( i=  pListBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v7392597++;   if (___v7392597 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "P250_LIST_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
}
async function sub_DrawCageUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var codeStr = '';  /* STRING */ 
   sz = Math.round(  66 );
   var ___v9351740 = 0; ___l2152466: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9351740++;   if (___v9351740 % 100 == 0) { await QB.autoLimit(); }
      var ___v9730617 = 0; ___l7692270: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9730617++;   if (___v9730617 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  44 + ( c -  1)  * ( sz +  2) );
         gy = Math.round(  128 + ( r -  1)  * ( sz +  2) );
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         if (QB.arrayValue(cageGrid, [ r ,   c]).value  ==   0) {
            lbl = QB.arrayValue(cageClue, [ id]).value;
         } else {
            lbl = QB.arrayValue(cageClue, [ id]).value  + " "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageGrid, [ r ,   c]).value))));
         }
         codeStr = (QB.func__Trim( (QB.func_Str(  r *  10 +  c))));
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CAGE_SEL" ,    codeStr);
      } 
   } 
   await sub_RegisterBtn(  8,    424,    62,    48,   "1" ,   "CAGE_NUM" ,   "1");
   await sub_RegisterBtn(  76,    424,    62,    48,   "2" ,   "CAGE_NUM" ,   "2");
   await sub_RegisterBtn(  144,    424,    62,    48,   "3" ,   "CAGE_NUM" ,   "3");
   await sub_RegisterBtn(  212,    424,    62,    48,   "4" ,   "CAGE_NUM" ,   "4");
   await sub_RegisterBtn(  280,    424,    72,    48,   "CLR" ,   "CAGE_CLR" ,   "");
   await sub_RegisterBtn(  8,    486,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    486,    226,    48,   "CHECK CAGE" ,   "CAGE_CHK" ,   "");
}
async function sub_DrawCrossSumUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var colHdr = '';  /* STRING */ 
   colHdr = "  ";
   var ___v2859748 = 0; ___l1810766: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2859748++;   if (___v2859748 % 100 == 0) { await QB.autoLimit(); }
      colHdr =  colHdr + "  "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossColClue, [ c]).value))))  + "   ";
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,    colHdr);
   sz = Math.round(  56 );
   var ___v3495068 = 0; ___l2219517: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3495068++;   if (___v3495068 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v6471248 = 0; ___l978841: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6471248++;   if (___v6471248 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  16 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   1) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  40,    46,    58)) , 'BF', undefined);
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  90,    102,    122)) , 'B', undefined);
         } else {
            if (QB.arrayValue(crossGrid, [ r ,   c]).value  ==   0) {
               lbl = ".";
            } else {
               lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossGrid, [ r ,   c]).value))));
            }
            await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CROSS_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         }
      } 
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 276 ,   gy +  20,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossRowClue, [ r]).value)))));
   } 
   var k = 0;  /* INTEGER */ 
   var ___v3581578 = 0; ___l537848: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v3581578++;   if (___v3581578 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    412,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    460,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  4)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k +  4)))));
   } 
   await sub_RegisterBtn(  8,    512,    100,    46,   "CLR" ,   "CROSS_CLR" ,   "");
   await sub_RegisterBtn(  114,    512,    100,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  220,    512,    132,    46,   "CHECK SUMS" ,   "CROSS_CHK" ,   "");
}
async function sub_DrawOtherUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var ch = '';  /* STRING */ 
   var k = 0;  /* INTEGER */ var startP = 0;  /* INTEGER */ var dashP = 0;  /* INTEGER */ 
   var parts = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ var partCnt = 0;  /* INTEGER */ 
   var sizeLbl = '';  /* STRING */ 
   sz = Math.round(   QB.func_Fix(QB.func_Cint(270 ) / QB.func_Cint(   nonoSize)) );
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   var ___v5496910 = 0; ___l8094798: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v5496910++;   if (___v5496910 % 100 == 0) { await QB.autoLimit(); }
      gx = Math.round(  82 + ( c -  1)  * ( sz +  1) );
      partCnt = Math.round(  0 );
      startP = Math.round(  1 );
      var ___v9036168 = 0; ___l4840257: do { if (QB.halted()) { return; }___v9036168++;   if (___v9036168 % 100 == 0) { await QB.autoLimit(); }
         dashP = Math.round( (QB.func_InStr(  startP,   QB.arrayValue(otherColClue, [ c]).value ,   "-")) );
         partCnt = Math.round(  partCnt +  1 );
         if ( dashP > 0) {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP,    dashP -  startP));
            startP = Math.round(  dashP +  1 );
         } else {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP));
            break ___l4840257;
         }
      } while (( partCnt < 5))
      var ___v2600918 = 0; ___l9145578: for ( k=  1; (1 > 0) ? ( k <=  partCnt) : ( k >=  partCnt);  k+=1) { if (QB.halted()) { return; } ___v2600918++;   if (___v2600918 % 100 == 0) { await QB.autoLimit(); }
         gy = Math.round(  192 - ( partCnt -  k +  1)  *  14 );
         QB.sub__PrintString( gx + (  QB.func_Fix(QB.func_Cint(sz ) / QB.func_Cint(   2)))  -  4 - ((QB.func_Len( QB.arrayValue(parts, [ k]).value))  -  1)  *  4 ,   gy,   QB.arrayValue(parts, [ k]).value);
      } 
   } 
   var ___v5086500 = 0; ___l5259190: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v5086500++;   if (___v5086500 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  196 + ( r -  1)  * ( sz +  1) );
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 78 - (QB.func_Len( QB.arrayValue(otherRowClue, [ r]).value))  *  8 ,   gy +  QB.func_Fix(QB.func_Cint(( sz -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(otherRowClue, [ r]).value);
      var ___v6082223 = 0; ___l1573197: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v6082223++;   if (___v6082223 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  82 + ( c -  1)  * ( sz +  1) );
         ___v7673125: { var ___v5022795 = QB.arrayValue(otherGrid, [ r ,   c]).value; 
            if (___v5022795 ==  1) {___v680999: { 
            ch = "#";
            } } else if (___v5022795 ==  2) {___v655790: { 
            ch = "X";
            } } else { ___v8111176: { 
            ch = "";
          }  } } 
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    ch,   "OTHER_CELL" ,   (QB.func__Trim( (QB.func_Str(  r *  100 +  c)))));
      } 
   } 
   sizeLbl = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))));
   await sub_RegisterBtn(  8,    480,    86,    48,    sizeLbl,   "NONO_SIZE" ,   "");
   await sub_RegisterBtn(  100,    480,    86,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  192,    480,    160,    48,   "CHECK GRID" ,   "OTHER_CHK" ,   "");
}
async function sub_DrawSynthesisUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var cols = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var submitLbl = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "TARGET:");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 150 ,   142,   (QB.func__Trim( (QB.func_Str(  targetNum)))));
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  exprStr))  ==   0) {
      QB.sub__PrintString( 18 ,   205,   "Tap numbers & operators below...");
   } else {
      QB.sub__PrintString( 18 ,   205,   (QB.func_Left(  exprStr,    40)));
   }
   gap = Math.round(  8 );
   if ( poolCount <=  4) {
      cols = Math.round(  poolCount );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v8539907 = 0; ___l480735: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v8539907++;   if (___v8539907 % 100 == 0) { await QB.autoLimit(); }
         bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
         await sub_RegisterBtn(  bx,    256,    bw,    58,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   } else {
      cols = Math.round(  3 );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v9412639 = 0; ___l733851: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v9412639++;   if (___v9412639 % 100 == 0) { await QB.autoLimit(); }
         if ( i <=  3) {
            bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
            by = Math.round(  250 );
         } else {
            bx = Math.round(  8 + ( i -  4)  * ( bw +  gap) );
            by = Math.round(  314 );
         }
         await sub_RegisterBtn(  bx,    by,    bw,    54,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   }
   by = Math.round(  382 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    52,   "+" ,   "OP" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    52,   "-" ,   "OP" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    52,   "*" ,   "OP" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    52,   "/" ,   "OP" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    52,   "(" ,   "OP" ,   "(");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    52,   ")" ,   "OP" ,   ")");
   await sub_RegisterBtn(  8,    446,    110,    48,   "BKSP" ,   "BKSP" ,   "");
   await sub_RegisterBtn(  125,    446,    110,    48,   "CLEAR" ,   "CLR" ,   "");
   await sub_RegisterBtn(  242,    446,    110,    48,   "HINT" ,   "HINT" ,   "");
   if ( roundSolved ==   1) {
      submitLbl = "NEXT PUZZLE";
   } else {
      submitLbl = "CHECK ANSWER";
   }
   await sub_RegisterBtn(  8,    506,    344,    58,    submitLbl,   "CHECK" ,   "");
   QB.sub_Color( (QB.func__RGB32(  140,    160,    185)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   586,   "Solved: "  + (QB.func__Trim( (QB.func_Str(  solvedCount))))  + "  |  Gen: ON-THE-FLY");
}
async function sub_DrawMathlerUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var cellW = 0;  /* INTEGER */ var cellH = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var cellBg = 0;  /* _UNSIGNED LONG */ var ch = '';  /* STRING */ var submitLbl = '';  /* STRING */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,   "Find hidden 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget)))));
   cellW = Math.round(  48 );
   cellH = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v5394672 = 0; ___l4469413: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v5394672++;   if (___v5394672 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( cellH +  gap) );
      var ___v7379942 = 0; ___l6207152: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v7379942++;   if (___v7379942 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  21 + ( c -  1)  * ( cellW +  gap) );
         ___v3570124: { var ___v9905884 = QB.arrayValue(mathlerMarks, [ r ,   c]).value; 
            if (___v9905884 ==  3) {___v726207: { 
            cellBg = Math.round( (QB.func__RGB32(  46,    138,    72)) );
            } } else if (___v9905884 ==  2) {___v9186547: { 
            cellBg = Math.round( (QB.func__RGB32(  184,    146,    36)) );
            } } else if (___v9905884 ==  1) {___v894760: { 
            cellBg = Math.round( (QB.func__RGB32(  62,    68,    80)) );
            } } else { ___v3877419: { 
            cellBg = Math.round( (QB.func__RGB32(  28,    34,    46)) );
          }  } } 
         QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,    cellBg, 'BF', undefined);
         if ( r ==   mathlerCurRow &  mathlerOver ==   0) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  130,    175,    225)) , 'B', undefined);
         } else {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  82,    95,    118)) , 'B', undefined);
         }
         if ( c <= (QB.func_Len( QB.arrayValue(mathlerGuesses, [ r]).value)) ) {
            ch = (QB.func_Mid( QB.arrayValue(mathlerGuesses, [ r]).value ,    c,    1));
            QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    cellBg);
            QB.sub__PrintString( gx +  20 ,   gy +  13,    ch);
         }
      } 
   } 
   var bw = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  440 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "1" ,   "MKEY" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "2" ,   "MKEY" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "3" ,   "MKEY" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "4" ,   "MKEY" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "5" ,   "MKEY" ,   "5");
   by = Math.round(  488 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "6" ,   "MKEY" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "7" ,   "MKEY" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "8" ,   "MKEY" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "9" ,   "MKEY" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "0" ,   "MKEY" ,   "0");
   by = Math.round(  536 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "+" ,   "MKEY" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "-" ,   "MKEY" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "*" ,   "MKEY" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "/" ,   "MKEY" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "DEL" ,   "MBKSP" ,   "");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    42,   "HNT" ,   "HINT" ,   "");
   if ( mathlerOver ==   1) {
      submitLbl = "NEW MATHLER";
   } else {
      submitLbl = "SUBMIT GUESS";
   }
   await sub_RegisterBtn(  8,    586,    344,    44,    submitLbl,   "MSUBMIT" ,   "");
}
async function sub_InitMagicPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var baseSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var tmpSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rot = 0;  /* INTEGER */ var flipH = 0;  /* INTEGER */ 
   var startVal = 0;  /* INTEGER */ var stepVal = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   1]).value = Math.round(  7 );
   QB.arrayValue(baseSq, [ 1 ,   2]).value = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   3]).value = Math.round(  5 );
   QB.arrayValue(baseSq, [ 2 ,   1]).value = Math.round(  2 );
   QB.arrayValue(baseSq, [ 2 ,   2]).value = Math.round(  4 );
   QB.arrayValue(baseSq, [ 2 ,   3]).value = Math.round(  6 );
   QB.arrayValue(baseSq, [ 3 ,   1]).value = Math.round(  3 );
   QB.arrayValue(baseSq, [ 3 ,   2]).value = Math.round(  8 );
   QB.arrayValue(baseSq, [ 3 ,   3]).value = Math.round(  1 );
   var ___v8382869 = 0; ___l2482544: for ( rot=  1; (1 > 0) ? ( rot <= (QB.func_Int( QB.func_Rnd() *  4))) : ( rot >= (QB.func_Int( QB.func_Rnd() *  4)));  rot+=1) { if (QB.halted()) { return; } ___v8382869++;   if (___v8382869 % 100 == 0) { await QB.autoLimit(); }
      var ___v4520293 = 0; ___l2409799: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v4520293++;   if (___v4520293 % 100 == 0) { await QB.autoLimit(); }
         var ___v5052526 = 0; ___l7489956: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5052526++;   if (___v5052526 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ c ,   4 -  r]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v2501310 = 0; ___l9825143: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2501310++;   if (___v2501310 % 100 == 0) { await QB.autoLimit(); }
         var ___v8468590 = 0; ___l5365754: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8468590++;   if (___v8468590 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   } 
   flipH = Math.round( (QB.func_Int( QB.func_Rnd() *  2)) );
   if ( flipH ==   1) {
      var ___v7528111 = 0; ___l946581: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v7528111++;   if (___v7528111 % 100 == 0) { await QB.autoLimit(); }
         var ___v2249835 = 0; ___l7612012: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2249835++;   if (___v2249835 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ r ,   4 -  c]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v8419665 = 0; ___l542788: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8419665++;   if (___v8419665 % 100 == 0) { await QB.autoLimit(); }
         var ___v2016988 = 0; ___l8396822: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2016988++;   if (___v2016988 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   }
   startVal = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
   stepVal = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   magicTarget = Math.round(  3 * ( startVal +  4 *  stepVal) );
   idx = Math.round(  0 );
   var ___v2012521 = 0; ___l7376582: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2012521++;   if (___v2012521 % 100 == 0) { await QB.autoLimit(); }
      var ___v5548980 = 0; ___l7835539: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5548980++;   if (___v5548980 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(magicSol, [ r ,   c]).value = Math.round(  startVal + QB.arrayValue(baseSq, [ r ,   c]).value  *  stepVal );
         idx = Math.round(  idx +  1 );
         QB.arrayValue(magicPool, [ idx]).value = Math.round(  startVal + ( idx -  1)  *  stepVal );
         QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v4567055 = 0; ___l3736171: while ( givenCnt < 3) { if (QB.halted()) { return; }___v4567055++;   if (___v4567055 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(magicGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(magicSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   magicSelR = Math.round(  1 );
   magicSelC = Math.round(  1 );
   var ___v5439196 = 0; ___l7772036: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5439196++;   if (___v5439196 % 100 == 0) { await QB.autoLimit(); }
      var ___v5673720 = 0; ___l7466404: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5673720++;   if (___v5673720 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            magicSelR = Math.round(  r );
            magicSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearMagicInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v4251721 = 0; ___l59951: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v4251721++;   if (___v4251721 % 100 == 0) { await QB.autoLimit(); }
      var ___v4659299 = 0; ___l6500019: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v4659299++;   if (___v4659299 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round( QB.arrayValue(magicSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawMagicUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 58 ,   122,   "MAGIC SUM = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + " (all lines)");
   sz = Math.round(  68 );
   var ___v2177596 = 0; ___l7343937: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2177596++;   if (___v2177596 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v9493152 = 0; ___l5888898: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v9493152++;   if (___v9493152 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  74 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(magicGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "MAGIC_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v7191064 = 0; ___l6340912: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v7191064++;   if (___v7191064 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  1)  *  68 );
      await sub_RegisterBtn(  bx,    372,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   var ___v8193468 = 0; ___l7335309: for ( k=  6; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v8193468++;   if (___v8193468 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  6)  *  68 );
      await sub_RegisterBtn(  bx,    424,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   await sub_RegisterBtn(  8 +  4 *  68,    424,    62,    46,   "CLR" ,   "MAGIC_CLR" ,   "");
   await sub_RegisterBtn(  8,    484,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    484,    226,    48,   "CHECK MAGIC" ,   "MAGIC_CHK" ,   "");
}
async function sub_VerifyMagicSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var found = 0;  /* INTEGER */ 
   var used = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ var lineSum = 0;  /* LONG */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v7705822 = 0; ___l3621312: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v7705822++;   if (___v7705822 % 100 == 0) { await QB.autoLimit(); }
      var ___v2733513 = 0; ___l1223165: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2733513++;   if (___v2733513 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(magicGrid, [ r ,   c]).value );
         if ( v ==   0) {
            failReason = "Fill all 9 squares first.";
            break ___l1223165;
         }
         found = Math.round(  0 );
         var ___v7731268 = 0; ___l3890336: for ( k=  1; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v7731268++;   if (___v7731268 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(magicPool, [ k]).value  ==   v & QB.arrayValue(used, [ k]).value  ==   0) {
               QB.arrayValue(used, [ k]).value = Math.round(  1 );
               found = Math.round(  1 );
               break ___l3890336;
            }
         } 
         if ( found ==   0) {
            failReason = "Duplicate/invalid "  + (QB.func__Trim( (QB.func_Str(  v))))  + ".";
            break ___l1223165;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l3621312;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5447882 = 0; ___l1149268: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5447882++;   if (___v5447882 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ r ,   1]).value  + QB.arrayValue(magicGrid, [ r ,   2]).value  + QB.arrayValue(magicGrid, [ r ,   3]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l1149268;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v4528756 = 0; ___l769201: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v4528756++;   if (___v4528756 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   c]).value  + QB.arrayValue(magicGrid, [ 2 ,   c]).value  + QB.arrayValue(magicGrid, [ 3 ,   c]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l769201;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   1]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   3]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Main diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   3]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   1]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Anti-diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "MAGIC SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitMagicPuzzle();
      }
   }
}
async function sub_InitFutoPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v7938749 = 0; ___l954558: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v7938749++;   if (___v7938749 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v8767841 = 0; ___l76388: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v8767841++;   if (___v8767841 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v2482113 = 0; ___l4255370: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2482113++;   if (___v2482113 % 100 == 0) { await QB.autoLimit(); }
      var ___v7182531 = 0; ___l5608893: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7182531++;   if (___v7182531 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(futoSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v5934054 = 0; ___l6474678: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5934054++;   if (___v5934054 % 100 == 0) { await QB.autoLimit(); }
      var ___v7727540 = 0; ___l7423480: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v7727540++;   if (___v7727540 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r ,   c +  1]).value ) {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   var ___v6136979 = 0; ___l9373345: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v6136979++;   if (___v6136979 % 100 == 0) { await QB.autoLimit(); }
      var ___v7234530 = 0; ___l2617927: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7234530++;   if (___v7234530 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r +  1 ,   c]).value ) {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v825874 = 0; ___l8081376: while ( givenCnt < 4) { if (QB.halted()) { return; }___v825874++;   if (___v825874 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(futoGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(futoSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   futoSelR = Math.round(  1 );
   futoSelC = Math.round(  1 );
   var ___v1568372 = 0; ___l8612278: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1568372++;   if (___v1568372 % 100 == 0) { await QB.autoLimit(); }
      var ___v9034551 = 0; ___l629167: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9034551++;   if (___v9034551 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            futoSelR = Math.round(  r );
            futoSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearFutoInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v8283386 = 0; ___l8930092: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8283386++;   if (___v8283386 % 100 == 0) { await QB.autoLimit(); }
      var ___v5001904 = 0; ___l9978754: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5001904++;   if (___v5001904 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round( QB.arrayValue(futoSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawFutoUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var signStr = '';  /* STRING */ 
   sz = Math.round(  52 );
   gap = Math.round(  16 );
   var ___v1779597 = 0; ___l1479695: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1779597++;   if (___v1779597 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  128 + ( r -  1)  * ( sz +  gap) );
      var ___v4578151 = 0; ___l8555064: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4578151++;   if (___v4578151 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  52 + ( c -  1)  * ( sz +  gap) );
         if (QB.arrayValue(futoGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "FUTO_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         if ( c < 4 & QB.arrayValue(futoHSign, [ r ,   c]).value  > 0) {
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1) {
               signStr = "<";
            } else {
               signStr = ">";
            }
            QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
            QB.sub__PrintString( gx +  sz +  4 ,   gy +  18,    signStr);
         }
         if ( r < 4 & QB.arrayValue(futoVSign, [ r ,   c]).value  > 0) {
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1) {
               signStr = "^";
            } else {
               signStr = "v";
            }
            QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
            QB.sub__PrintString( gx +  22 ,   gy +  sz,    signStr);
         }
      } 
   } 
   await sub_RegisterBtn(  8,    424,    62,    48,   "1" ,   "FUTO_NUM" ,   "1");
   await sub_RegisterBtn(  76,    424,    62,    48,   "2" ,   "FUTO_NUM" ,   "2");
   await sub_RegisterBtn(  144,    424,    62,    48,   "3" ,   "FUTO_NUM" ,   "3");
   await sub_RegisterBtn(  212,    424,    62,    48,   "4" ,   "FUTO_NUM" ,   "4");
   await sub_RegisterBtn(  280,    424,    72,    48,   "CLR" ,   "FUTO_CLR" ,   "");
   await sub_RegisterBtn(  8,    486,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    486,    226,    48,   "CHECK FUTO" ,   "FUTO_CHK" ,   "");
}
async function sub_VerifyFutoSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v958982 = 0; ___l9335428: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v958982++;   if (___v958982 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v4131089 = 0; ___l5277163: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4131089++;   if (___v4131089 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l5277163;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l5277163;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l9335428;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v9381721 = 0; ___l4018896: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9381721++;   if (___v9381721 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v1952347 = 0; ___l5089511: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1952347++;   if (___v1952347 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l5089511;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l4018896;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v7922449 = 0; ___l1280223: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7922449++;   if (___v7922449 % 100 == 0) { await QB.autoLimit(); }
         var ___v2163626 = 0; ___l993206: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2163626++;   if (___v2163626 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '<' sign.";
               break ___l993206;
            } else if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '>' sign.";
               break ___l993206;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l1280223;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v9926503 = 0; ___l9379295: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v9926503++;   if (___v9926503 % 100 == 0) { await QB.autoLimit(); }
         var ___v1122960 = 0; ___l8577237: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1122960++;   if (___v1122960 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates '^' sign.";
               break ___l8577237;
            } else if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates 'v' sign.";
               break ___l8577237;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l9379295;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FUTOSHIKI SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitFutoPuzzle();
      }
   }
}
async function sub_InitPyramidPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v8866172 = 0; ___l9867015: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8866172++;   if (___v8866172 % 100 == 0) { await QB.autoLimit(); }
      var ___v6330959 = 0; ___l3049733: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6330959++;   if (___v6330959 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v8496950 = 0; ___l866554: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8496950++;   if (___v8496950 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(pyrSol, [ 4 ,   c]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  5))  +  1 );
   } 
   var ___v7837061 = 0; ___l8769216: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v7837061++;   if (___v7837061 % 100 == 0) { await QB.autoLimit(); }
      var ___v5513783 = 0; ___l2854596: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v5513783++;   if (___v5513783 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r +  1 ,   c]).value  + QB.arrayValue(pyrSol, [ r +  1 ,   c +  1]).value );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v2145783 = 0; ___l1275846: while ( givenCnt < 4) { if (QB.halted()) { return; }___v2145783++;   if (___v2145783 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  rPick))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(pyrGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(pyrSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   pyrSelR = Math.round(  4 );
   pyrSelC = Math.round(  1 );
   var ___v4707320 = 0; ___l6942590: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4707320++;   if (___v4707320 % 100 == 0) { await QB.autoLimit(); }
      var ___v8622969 = 0; ___l1822676: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v8622969++;   if (___v8622969 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            pyrSelR = Math.round(  r );
            pyrSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearPyramidInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v6620164 = 0; ___l5658002: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6620164++;   if (___v6620164 % 100 == 0) { await QB.autoLimit(); }
      var ___v8402044 = 0; ___l4406897: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v8402044++;   if (___v8402044 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawPyramidUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var bh = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var rowW = 0;  /* INTEGER */ var startX = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ 
   bw = Math.round(  68 );
   bh = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v7703121 = 0; ___l6225565: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7703121++;   if (___v7703121 % 100 == 0) { await QB.autoLimit(); }
      rowW = Math.round(  r *  bw + ( r -  1)  *  gap );
      startX = Math.round(  QB.func_Fix(QB.func_Cint(( SCR_W -  rowW)  ) / QB.func_Cint(   2)) );
      gy = Math.round(  126 + ( r -  1)  * ( bh +  5) );
      var ___v5790256 = 0; ___l5301093: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v5790256++;   if (___v5790256 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  startX + ( c -  1)  * ( bw +  gap) );
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    bw,    bh,    lbl,   "PYR_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v2971449 = 0; ___l6348525: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v2971449++;   if (___v2971449 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    326,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    374,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  5)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k +  5)))));
   } 
   await sub_RegisterBtn(  8,    424,    82,    44,   "-1" ,   "PYR_ADJ" ,   "-1");
   await sub_RegisterBtn(  95,    424,    82,    44,   "+1" ,   "PYR_ADJ" ,   "1");
   await sub_RegisterBtn(  182,    424,    82,    44,   "+5" ,   "PYR_ADJ" ,   "5");
   await sub_RegisterBtn(  269,    424,    83,    44,   "CLR" ,   "PYR_CLR" ,   "");
   await sub_RegisterBtn(  8,    482,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    482,    226,    48,   "CHECK PYR" ,   "PYR_CHK" ,   "");
}
async function sub_VerifyPyramidSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v2174937 = 0; ___l5084488: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2174937++;   if (___v2174937 % 100 == 0) { await QB.autoLimit(); }
      var ___v1161110 = 0; ___l2489894: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v1161110++;   if (___v1161110 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  <=  0) {
            failReason = "Fill all 10 bricks first.";
            break ___l2489894;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l5084488;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v2429742 = 0; ___l3174195: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v2429742++;   if (___v2429742 % 100 == 0) { await QB.autoLimit(); }
         var ___v2385020 = 0; ___l653701: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v2385020++;   if (___v2385020 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(pyrGrid, [ r ,   c]).value  !=  QB.arrayValue(pyrGrid, [ r +  1 ,   c]).value  + QB.arrayValue(pyrGrid, [ r +  1 ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " brick "  + (QB.func__Trim( (QB.func_Str(  c))))  + " <> sum below.";
               break ___l653701;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l3174195;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "PYRAMID SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitPyramidPuzzle();
      }
   }
}
async function sub_InitPrimePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var primes = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   var k = 0;  /* INTEGER */ var prod = 0;  /* LONG */ 
   var minTgt = 0;  /* LONG */ var maxTgt = 0;  /* LONG */ 
   hintStage = Math.round(  0 );
   if ( primeFactorGoal < 3 |  primeFactorGoal > 6) {
      primeFactorGoal = Math.round(  3 );
   }
   QB.arrayValue(primes, [ 1]).value = Math.round(  2 );
   QB.arrayValue(primes, [ 2]).value = Math.round(  3 );
   QB.arrayValue(primes, [ 3]).value = Math.round(  5 );
   QB.arrayValue(primes, [ 4]).value = Math.round(  7 );
   QB.arrayValue(primes, [ 5]).value = Math.round(  11 );
   QB.arrayValue(primes, [ 6]).value = Math.round(  13 );
   QB.arrayValue(primes, [ 7]).value = Math.round(  17 );
   QB.arrayValue(primes, [ 8]).value = Math.round(  19 );
   QB.arrayValue(primes, [ 9]).value = Math.round(  23 );
   ___v3820907: { var ___v4856469 =  primeFactorGoal; 
      if (___v4856469 ==  3) {___v9666241: { 
      minTgt = Math.round(  24 );
      maxTgt = Math.round(  360 );
      } } else if (___v4856469 ==  4) {___v8289297: { 
      minTgt = Math.round(  120 );
      maxTgt = Math.round(  1800 );
      } } else if (___v4856469 ==  5) {___v817956: { 
      minTgt = Math.round(  480 );
      maxTgt = Math.round(  6500 );
      } } else { ___v7413496: { 
      minTgt = Math.round(  1500 );
      maxTgt = Math.round(  25000 );
    }  } } 
   var ___v4709511 = 0; ___l6957322: do { if (QB.halted()) { return; }___v4709511++;   if (___v4709511 % 100 == 0) { await QB.autoLimit(); }
      prod = Math.round(  1 );
      var ___v1977650 = 0; ___l9176943: for ( k=  1; (1 > 0) ? ( k <=  primeFactorGoal) : ( k >=  primeFactorGoal);  k+=1) { if (QB.halted()) { return; } ___v1977650++;   if (___v1977650 % 100 == 0) { await QB.autoLimit(); }
         prod = Math.round(  prod * QB.arrayValue(primes, [(QB.func_Int( QB.func_Rnd() *  9))  +  1]).value );
      } 
   } while (( prod < minTgt |  prod > maxTgt))
   primeTarget = Math.round(  prod );
   await sub_ClearPrimeInputs();
}
async function sub_ClearPrimeInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   primeCount = Math.round(  0 );
}
async function sub_DrawPrimeUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var prodStr = '';  /* STRING */ var curProd = 0;  /* LONG */ var facLbl = '';  /* STRING */ 
   curProd = Math.round(  1 );
   prodStr = "";
   var ___v6826937 = 0; ___l6841519: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v6826937++;   if (___v6826937 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
      if ( i > 1) {
         prodStr =  prodStr + " * ";
      }
      prodStr =  prodStr + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeFactors, [ i]).value))));
   } 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "FACTOR TARGET ("  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes):");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   150,   (QB.func__Trim( (QB.func_Str(  primeTarget)))));
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ( primeCount ==   0) {
      QB.sub__PrintString( 18 ,   203,   "Tap "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " prime factors below...");
   } else {
      QB.sub__PrintString( 18 ,   203,   (QB.func_Left(  prodStr + " = "  + (QB.func__Trim( (QB.func_Str(  curProd)))) ,    40)));
   }
   await sub_RegisterBtn(  8,    252,    110,    48,   "2" ,   "PRIME_ADD" ,   "2");
   await sub_RegisterBtn(  125,    252,    110,    48,   "3" ,   "PRIME_ADD" ,   "3");
   await sub_RegisterBtn(  242,    252,    110,    48,   "5" ,   "PRIME_ADD" ,   "5");
   await sub_RegisterBtn(  8,    306,    110,    48,   "7" ,   "PRIME_ADD" ,   "7");
   await sub_RegisterBtn(  125,    306,    110,    48,   "11" ,   "PRIME_ADD" ,   "11");
   await sub_RegisterBtn(  242,    306,    110,    48,   "13" ,   "PRIME_ADD" ,   "13");
   await sub_RegisterBtn(  8,    360,    110,    48,   "17" ,   "PRIME_ADD" ,   "17");
   await sub_RegisterBtn(  125,    360,    110,    48,   "19" ,   "PRIME_ADD" ,   "19");
   await sub_RegisterBtn(  242,    360,    110,    48,   "23" ,   "PRIME_ADD" ,   "23");
   facLbl = (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " FAC";
   await sub_RegisterBtn(  8,    422,    82,    46,    facLbl,   "PRIME_FAC" ,   "");
   await sub_RegisterBtn(  95,    422,    82,    46,   "BKSP" ,   "PRIME_BKSP" ,   "");
   await sub_RegisterBtn(  182,    422,    82,    46,   "CLEAR" ,   "PRIME_CLR" ,   "");
   await sub_RegisterBtn(  269,    422,    83,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  8,    480,    344,    54,   "CHECK PRIMES" ,   "PRIME_CHK" ,   "");
}
async function sub_VerifyPrimeSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var curProd = 0;  /* LONG */ var ptsEarned = 0;  /* LONG */ 
   if ( primeCount ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Tap prime factors first!";
      return;
   }
   curProd = Math.round(  1 );
   var ___v394839 = 0; ___l14605: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v394839++;   if (___v394839 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
   } 
   if ( curProd ==   primeTarget) {
      ptsEarned = Math.round(  100 + ( primeFactorGoal -  3)  *  30 - ( hintStage *  25) );
      if ( ptsEarned < 20) {
         ptsEarned = Math.round(  20 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FACTORED! = "  + (QB.func__Trim( (QB.func_Str(  primeTarget))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
      await sub_InitPrimePuzzle();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearPrimeInputs();
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> RETRY.";
      } else {
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> NEW.";
         await sub_InitPrimePuzzle();
      }
   }
}
async function sub_BuildFirst250Primes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var count = 0;  /* INTEGER */ var candidate = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ var isP = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   candidate = Math.round(  2 );
   var ___v6824803 = 0; ___l1299425: while ( count < 250) { if (QB.halted()) { return; }___v6824803++;   if (___v6824803 % 100 == 0) { await QB.autoLimit(); }
      isP = Math.round(  1 );
      d = Math.round(  2 );
      var ___v8564111 = 0; ___l2406260: while ( d *  d <=  candidate) { if (QB.halted()) { return; }___v8564111++;   if (___v8564111 % 100 == 0) { await QB.autoLimit(); }
         if (( candidate %  d)  ==   0) {
            isP = Math.round(  0 );
            break ___l2406260;
         }
         d = Math.round(  d +  1 );
      }
      if ( isP ==   1) {
         count = Math.round(  count +  1 );
         QB.arrayValue(primeList, [ count]).value = Math.round(  candidate );
      }
      candidate = Math.round(  candidate +  1 );
   }
}
async function sub_InitPrime250Mode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   p250Index = Math.round(  1 );
   p250Input = "";
   p250Streak = Math.round(  0 );
   p250ListOpen = Math.round(  0 );
   p250ListPage = Math.round(  0 );
   hintStage = Math.round(  0 );
}
async function sub_DrawPrime250UI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var prevInfo = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "ENTER PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " OF 250");
   if ( p250Index > 1) {
      prevInfo = "Prev (#"  + (QB.func__Trim( (QB.func_Str(  p250Index -  1))))  + "): "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index -  1]).value))))  + "  |  Streak: "  + (QB.func__Trim( (QB.func_Str(  p250Streak))));
   } else {
      prevInfo = "First prime (smallest > 1) | Streak: 0";
   }
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   154,   (QB.func_Left(  prevInfo,    40)));
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  p250Input))  ==   0) {
      QB.sub__PrintString( 18 ,   211,   "Type prime digits below...");
   } else {
      QB.sub__PrintString( 18 ,   211,    p250Input);
   }
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  262 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "1" ,   "P250_DIG" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "2" ,   "P250_DIG" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "3" ,   "P250_DIG" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "4" ,   "P250_DIG" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "5" ,   "P250_DIG" ,   "5");
   by = Math.round(  314 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "6" ,   "P250_DIG" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "7" ,   "P250_DIG" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "8" ,   "P250_DIG" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "9" ,   "P250_DIG" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "0" ,   "P250_DIG" ,   "0");
   await sub_RegisterBtn(  8,    372,    82,    46,   "BKSP" ,   "P250_BKSP" ,   "");
   await sub_RegisterBtn(  95,    372,    82,    46,   "REVEAL" ,   "P250_REV" ,   "");
   await sub_RegisterBtn(  182,    372,    82,    46,   "LIST 250" ,   "P250_LIST_OPEN" ,   "");
   await sub_RegisterBtn(  269,    372,    83,    46,   "RESET" ,   "P250_RST" ,   "");
   await sub_RegisterBtn(  8,    430,    344,    56,   "CHECK PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index)))) ,   "P250_CHK" ,   "");
}
async function sub_VerifyPrime250Entry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var guessVal = 0;  /* LONG */ var expectedVal = 0;  /* LONG */ 
   if ((QB.func_Len(  p250Input))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter a number first!";
      return;
   }
   guessVal = Math.round( (QB.func_Val(  p250Input)) );
   expectedVal = Math.round( QB.arrayValue(primeList, [ p250Index]).value );
   if ( guessVal ==   expectedVal) {
      p250Streak = Math.round(  p250Streak +  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  25 );
      statusIsError = Math.round(  0 );
      if ( p250Index < 250) {
         statusMsg = "CORRECT! #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str(  expectedVal))))  + " (+25 pts)";
         p250Index = Math.round(  p250Index +  1 );
         p250Input = "";
         await sub_QueueTone(  740,    45);
      } else {
         statusMsg = "ALL 250 PRIMES COMPLETED! (+25 pts)";
         p250Input = "";
         await sub_QueueWinChime();
      }
   } else {
      p250Streak = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      statusMsg = "Not "  + (QB.func__Trim( (QB.func_Str(  guessVal))))  + " -> try #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " again (or REVEAL).";
      p250Input = "";
   }
}
async function sub_DrawPrime250Overlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var startIdx = 0;  /* INTEGER */ var row = 0;  /* INTEGER */ var col = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var xPos = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ var cellTxt = '';  /* STRING */ 
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  p250ListPage *  50 +  1 );
   QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 16 ,   58,   "FIRST 250 PRIMES (#"  + (QB.func__Trim( (QB.func_Str(  startIdx))))  + "-#"  + (QB.func__Trim( (QB.func_Str(  startIdx +  49))))  + ")");
   QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   var ___v4044540 = 0; ___l3258894: for ( row=  0; (1 > 0) ? ( row <=  9) : ( row >=  9);  row+=1) { if (QB.halted()) { return; } ___v4044540++;   if (___v4044540 % 100 == 0) { await QB.autoLimit(); }
      yPos = Math.round(  84 +  row *  44 );
      var ___v6808342 = 0; ___l3952617: for ( col=  0; (1 > 0) ? ( col <=  4) : ( col >=  4);  col+=1) { if (QB.halted()) { return; } ___v6808342++;   if (___v6808342 % 100 == 0) { await QB.autoLimit(); }
         idx = Math.round(  startIdx +  col *  10 +  row );
         xPos = Math.round(  12 +  col *  68 );
         cellTxt = (QB.func__Trim( (QB.func_Str(  idx))))  + ":"  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ idx]).value))));
         QB.sub__PrintString( xPos ,   yPos,    cellTxt);
      } 
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 272 ,   548,   "Pg "  + (QB.func__Trim( (QB.func_Str(  p250ListPage +  1))))  + "/5");
   if ( p250ListPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "PREV" ,   "P250_LIST_PREV" ,   "");
   }
   if ( p250ListPage < 4) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT" ,   "P250_LIST_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "P250_LIST_CLOSE" ,   "");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   if ( btnCount >=  MAX_BTNS) {
      return;
   }
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetBtnColor(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
var GetBtnColor = null;
/* implicit variables: */ 
   var p = 0;  /* INTEGER */ 
   ___v7642031: { var ___v2376300 =  act; 
      if (___v2376300 == "PAGE") {___v2811024: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v2376300 == "MODE") {___v3780485: { 
      if ((QB.func_Val(  prm))  ==   appMode) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v2376300 == "SOUND") {___v3317779: { 
      if ( soundMuted ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  145,    52,    52)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      }
      } } else if (___v2376300 == "RETRY_TOGGLE") {___v1743863: { 
      if ( retryOnFail ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v2376300 == "NEW") {___v2226719: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v2376300 == "POOL") {___v2869824: { 
      if (QB.arrayValue(poolUsed, [(QB.func_Val(  prm))]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    42,    54)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      }
      } } else if (___v2376300 == "OP") {___v6540485: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v2376300 == "BKSP"  || ___v2376300 ==   "CLR"  || ___v2376300 ==   "MBKSP"  || ___v2376300 ==   "CAGE_CLR"  || ___v2376300 ==   "CROSS_CLR"  || ___v2376300 ==   "MAGIC_CLR"  || ___v2376300 ==   "FUTO_CLR"  || ___v2376300 ==   "PYR_CLR"  || ___v2376300 ==   "PRIME_BKSP"  || ___v2376300 ==   "PRIME_CLR"  || ___v2376300 ==   "P250_BKSP"  || ___v2376300 ==   "P250_RST") {___v3103576: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  148,    54,    54)) );
      } } else if (___v2376300 == "NEW"  || ___v2376300 ==   "NONO_SIZE"  || ___v2376300 ==   "PRIME_FAC"  || ___v2376300 ==   "P250_LIST_OPEN") {___v7564084: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v2376300 == "HINT"  || ___v2376300 ==   "P250_REV") {___v1108218: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } } else if (___v2376300 == "CHECK"  || ___v2376300 ==   "MSUBMIT"  || ___v2376300 ==   "CAGE_CHK"  || ___v2376300 ==   "CROSS_CHK"  || ___v2376300 ==   "OTHER_CHK"  || ___v2376300 ==   "MAGIC_CHK"  || ___v2376300 ==   "FUTO_CHK"  || ___v2376300 ==   "PYR_CHK"  || ___v2376300 ==   "PRIME_CHK"  || ___v2376300 ==   "P250_CHK") {___v1573837: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } } else if (___v2376300 == "MAGIC_SEL") {___v1257913: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   magicSelR & ( p %  10)  ==   magicSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v2376300 == "CAGE_SEL") {___v5837888: { 
      p = Math.round( (QB.func_Val(  prm)) );
      var cr = 0;  /* INTEGER */ var cc = 0;  /* INTEGER */ var cid = 0;  /* INTEGER */ 
      cr = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cc = Math.round(  p %  10 );
      if (QB.arrayValue(cellLocked, [ cr ,   cc]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ( cr ==   cageSelR &  cc ==   cageSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         cid = Math.round( QB.arrayValue(cageId, [ cr ,   cc]).value  %  4 );
         ___v2800770: { var ___v576357 =  cid; 
            if (___v576357 ==  0) {___v1183071: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    42,    56)) );
            } } else if (___v576357 ==  1) {___v7744543: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  46,    40,    62)) );
            } } else if (___v576357 ==  2) {___v2310005: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    52,    56)) );
            } } else { ___v7738984: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  52,    46,    40)) );
          }  } } 
      }
      } } else if (___v2376300 == "CROSS_SEL") {___v8450949: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   crossSelR & ( p %  10)  ==   crossSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v2376300 == "OTHER_CELL") {___v2193350: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if (QB.arrayValue(otherGrid, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    145,    195)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v2376300 == "PRIME_ADD") {___v2706259: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      } } else if (___v2376300 == "PYR_ADJ") {___v7822195: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v2376300 == "FUTO_SEL") {___v6885400: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   futoSelR & ( p %  10)  ==   futoSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v2376300 == "PYR_SEL") {___v3337752: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   pyrSelR & ( p %  10)  ==   pyrSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v2376300 == "MKEY") {___v2429792: { 
      if ( prm ==  "+"  |  prm ==  "-"  |  prm ==  "*"  |  prm ==  "/" ) {
         GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
      }
      } } else { ___v1681383: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
    }  } } 
return GetBtnColor;
}
async function sub_QueueTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingToneFreq = Math.round(  freqHz );
   pendingToneDur = Math.round(  durMs );
}
async function sub_QueueWinChime() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingWinChime = Math.round(  3 );
}
async function sub_EmitTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._tnsAudioCtx) {
                var AC = window.AudioContext || window.webkitAudioContext;
                if (AC) { window._tnsAudioCtx = new AC(); }
            }
            var ctx = window._tnsAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var osc = ctx.createOscillator(); var g = ctx.createGain();
                var now = ctx.currentTime; var d = durMs / 1000.0;
                osc.type = "sine"; osc.frequency.setValueAtTime(freqHz, now);
                g.gain.setValueAtTime(0.001, now);
                g.gain.exponentialRampToValueAtTime(0.18, now + 0.006);
                g.gain.exponentialRampToValueAtTime(0.001, now + d);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + d);
            }
        } catch (e) {}
//-------- END JS native code block --------
}

}