async function __qbjs_run() {
/* global constants: */ const MAX_BTNS  =    96; const SCR_W  =    360; const SCR_H  =    640; 
/* shared variables: */ var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var helpOpen = 0; var helpPage = 0; var helpLines = QB.initArray([0], ''); var helpLineCount = 0; var hintStage = 0; var appMode = 0; var modePage = 0; var statusMsg = ''; var statusIsError = 0; var soundMuted = 0; var scoreTotal = 0; var solvedCount = 0; var retryOnFail = 0; var pendingToneFreq = 0; var pendingToneDur = 0; var pendingWinChime = 0; var poolNums = QB.initArray([0], 0); var poolUsed = QB.initArray([0], 0); var poolCount = 0; var targetNum = 0; var exprStr = ''; var exprTokens = QB.initArray([0], ''); var exprTokKind = QB.initArray([0], 0); var exprTokPool = QB.initArray([0], 0); var exprLen = 0; var roundSolved = 0; var hintText = ''; var savedPool = QB.initArray([0], 0); var savedPoolCount = 0; var savedTarget = 0; var savedHint = ''; var mathlerTarget = 0; var mathlerSecret = ''; var mathlerGuesses = QB.initArray([0], ''); var mathlerMarks = QB.initArray([0], 0); var mathlerCurRow = 0; var mathlerOver = 0; var mathlerWon = 0; var savedMathSecret = ''; var savedMathTarget = 0; var cellLocked = QB.initArray([0], 0); var cageGrid = QB.initArray([0], 0); var cageSol = QB.initArray([0], 0); var cageId = QB.initArray([0], 0); var cageClue = QB.initArray([0], ''); var cageCount = 0; var cageSelR = 0; var cageSelC = 0; var crossShaded = QB.initArray([0], 0); var crossGrid = QB.initArray([0], 0); var crossSol = QB.initArray([0], 0); var crossRowClue = QB.initArray([0], 0); var crossColClue = QB.initArray([0], 0); var crossSelR = 0; var crossSelC = 0; var otherGrid = QB.initArray([0], 0); var otherSol = QB.initArray([0], 0); var otherRowClue = QB.initArray([0], ''); var otherColClue = QB.initArray([0], ''); var evalSrc = ''; var evalPos = 0; var evalErr = 0; 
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
   QB.resizeArray(cellLocked, [{l: 1,u: 5},{l: 1,u: 5}], 0, false);  /* INTEGER */ 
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
   QB.resizeArray(otherGrid, [{l: 1,u: 5},{l: 1,u: 5}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherSol, [{l: 1,u: 5},{l: 1,u: 5}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherRowClue, [{l: 1,u: 5}], '', false);  /* STRING */ 
   QB.resizeArray(otherColClue, [{l: 1,u: 5}], '', false);  /* STRING */ 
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
   await sub_InitOtherPuzzle();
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
   var ___v4513783 = 0; ___l70050: do { if (QB.halted()) { return; }___v4513783++;   if (___v4513783 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v7905307 = 0; ___l4211758: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v7905307++;   if (___v7905307 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            hit = Math.round(  0 );
            var ___v6878735 = 0; ___l2837234: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v6878735++;   if (___v6878735 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     if ( helpOpen ==   0 | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    5))  ==  "HELP_" ) {
                        await sub_HandleClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                        hit = Math.round(  1 );
                        break ___l2837234;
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
      ___v8686951: { var ___v7617389 =  pendingWinChime; 
         if (___v7617389 ==  3) {___v9996698: { 
         await sub_EmitTone(  523,    70);
         pendingWinChime = Math.round(  2 );
         } } else if (___v7617389 ==  2) {___v9387159: { 
         await sub_EmitTone(  659,    70);
         pendingWinChime = Math.round(  1 );
         } } else if (___v7617389 ==  1) {___v631670: { 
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
   ___v4337139: { var ___v525456 =  m; 
      if (___v525456 ==  1) {___v9297964: { 
      if ( isRetry ==   1 &  savedPoolCount ==   4) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY 24: use all 4 numbers once.";
      } else {
         await sub_GenerateVerified24();
      }
      } } else if (___v525456 ==  2) {___v4602867: { 
      if ( isRetry ==   1 &  savedPoolCount ==   6) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Countdown: hit target.";
      } else {
         await sub_GenerateVerifiedCountdown();
      }
      } } else if (___v525456 ==  3) {___v1023: { 
      if ( isRetry ==   1 &  savedPoolCount ==   5) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Krypto: use all 5 cards once.";
      } else {
         await sub_GenerateVerifiedKrypto();
      }
      } } else if (___v525456 ==  4) {___v4242957: { 
      if ( isRetry ==   1 & (QB.func_Len(  savedMathSecret))  ==   6) {
         await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
         statusMsg = "RETRY Mathler: = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      } else {
         await sub_GenerateVerifiedMathler();
      }
      } } else if (___v525456 ==  5) {___v7082953: { 
      if ( isRetry ==   0) {
         await sub_InitCagePuzzle();
      } else {
         await sub_ClearCageInputs();
      }
      statusMsg = "Cage: 1-4 per row/col, match clues.";
      } } else if (___v525456 ==  6) {___v1240577: { 
      if ( isRetry ==   0) {
         await sub_InitCrossSumPuzzle();
      } else {
         await sub_ClearCrossSumInputs();
      }
      statusMsg = "CrossSum: match row & col sums.";
      } } else if (___v525456 ==  7) {___v2609869: { 
      if ( isRetry ==   0) {
         await sub_InitOtherPuzzle();
      } else {
         await sub_ClearOtherInputs();
      }
      statusMsg = "OTHER: fill cells to match clues.";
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
   var ___v3458068 = 0; ___l1350503: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v3458068++;   if (___v3458068 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v6045473 = 0; ___l1521970: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v6045473++;   if (___v6045473 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v8914642 = 0; ___l704334: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8914642++;   if (___v8914642 % 100 == 0) { await QB.autoLimit(); }
      var ___v5979834 = 0; ___l7098049: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5979834++;   if (___v5979834 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v5750648 = 0; ___l3413458: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5750648++;   if (___v5750648 % 100 == 0) { await QB.autoLimit(); }
      var ___v4344714 = 0; ___l4199892: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4344714++;   if (___v4344714 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cageId, [ r ,   c]).value  ==   0) {
            curId = Math.round(  curId +  1 );
            QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  curId );
            cellCnt = Math.round(  1 );
            QB.arrayValue(cellsR, [ 1]).value = Math.round(  r );
            QB.arrayValue(cellsC, [ 1]).value = Math.round(  c );
            var targetSize = 0;  /* INTEGER */ 
            targetSize = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
            var ___v2601952 = 0; ___l1807587: for ( tries=  1; (1 > 0) ? ( tries <=  8) : ( tries >=  8);  tries+=1) { if (QB.halted()) { return; } ___v2601952++;   if (___v2601952 % 100 == 0) { await QB.autoLimit(); }
               if ( cellCnt >=  targetSize) {
                  break ___l1807587;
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
            var ___v112892 = 0; ___l44907: for ( i=  1; (1 > 0) ? ( i <=  cellCnt) : ( i >=  cellCnt);  i+=1) { if (QB.halted()) { return; } ___v112892++;   if (___v112892 % 100 == 0) { await QB.autoLimit(); }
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
               ___v1473557: { var ___v7093387 =  opPick; 
                  if (___v7093387 ==  1) {___v1743079: { 
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
                  } } else if (___v7093387 ==  2) {___v2579411: { 
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
                  } } else { ___v9510725: { 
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
   var ___v7703222 = 0; ___l7270860: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7703222++;   if (___v7703222 % 100 == 0) { await QB.autoLimit(); }
      var ___v988922 = 0; ___l7142830: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v988922++;   if (___v988922 % 100 == 0) { await QB.autoLimit(); }
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         cnt = Math.round(  0 );
         var ___v1539227 = 0; ___l9830896: for ( r2=  1; (1 > 0) ? ( r2 <=  4) : ( r2 >=  4);  r2+=1) { if (QB.halted()) { return; } ___v1539227++;   if (___v1539227 % 100 == 0) { await QB.autoLimit(); }
            var ___v303004 = 0; ___l3586476: for ( c2=  1; (1 > 0) ? ( c2 <=  4) : ( c2 >=  4);  c2+=1) { if (QB.halted()) { return; } ___v303004++;   if (___v303004 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v8476313 = 0; ___l8453593: for ( attempt=  1; (1 > 0) ? ( attempt <=  12) : ( attempt >=  12);  attempt+=1) { if (QB.halted()) { return; } ___v8476313++;   if (___v8476313 % 100 == 0) { await QB.autoLimit(); }
      var ___v729947 = 0; ___l6859689: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v729947++;   if (___v729947 % 100 == 0) { await QB.autoLimit(); }
         var ___v4257280 = 0; ___l8933017: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4257280++;   if (___v4257280 % 100 == 0) { await QB.autoLimit(); }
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
      var ___v204933 = 0; ___l359076: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v204933++;   if (___v204933 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v6548752 = 0; ___l3088626: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6548752++;   if (___v6548752 % 100 == 0) { await QB.autoLimit(); }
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
      var ___v3977594 = 0; ___l1709757: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3977594++;   if (___v3977594 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v8847433 = 0; ___l796520: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8847433++;   if (___v8847433 % 100 == 0) { await QB.autoLimit(); }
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
         var ___v9768269 = 0; ___l1046622: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9768269++;   if (___v9768269 % 100 == 0) { await QB.autoLimit(); }
            var ___v6886357 = 0; ___l4520687: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6886357++;   if (___v6886357 % 100 == 0) { await QB.autoLimit(); }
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
               break ___l8453593;
            }
         }
      }
   } 
   if ( ok !=   1) {
      var ___v5424247 = 0; ___l1795574: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5424247++;   if (___v5424247 % 100 == 0) { await QB.autoLimit(); }
         var ___v7541133 = 0; ___l6344258: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7541133++;   if (___v7541133 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v9076021 = 0; ___l3954781: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9076021++;   if (___v9076021 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(crossRowClue, [ r]).value = Math.round(  0 );
      QB.arrayValue(crossColClue, [ r]).value = Math.round(  0 );
   } 
   var ___v236200 = 0; ___l7500753: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v236200++;   if (___v236200 % 100 == 0) { await QB.autoLimit(); }
      var ___v1793537 = 0; ___l9875928: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1793537++;   if (___v1793537 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            QB.arrayValue(crossRowClue, [ r]).value = Math.round( QB.arrayValue(crossRowClue, [ r]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
            QB.arrayValue(crossColClue, [ c]).value = Math.round( QB.arrayValue(crossColClue, [ c]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
         }
      } 
   } 
   crossSelR = Math.round(  1 );
   crossSelC = Math.round(  1 );
   var ___v851074 = 0; ___l405332: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v851074++;   if (___v851074 % 100 == 0) { await QB.autoLimit(); }
      var ___v2742445 = 0; ___l2545465: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2742445++;   if (___v2742445 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v8126601 = 0; ___l3186049: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v8126601++;   if (___v8126601 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(digits, [ i]).value = Math.round(  i );
   } 
   var ___v6840348 = 0; ___l6365858: for ( i=  9; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v6840348++;   if (___v6840348 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(digits, [ i]).value );
      QB.arrayValue(digits, [ i]).value = Math.round( QB.arrayValue(digits, [ j]).value );
      QB.arrayValue(digits, [ j]).value = Math.round(  t );
   } 
   r = Math.round( QB.arrayValue(openR, [ idx]).value );
   c = Math.round( QB.arrayValue(openC, [ idx]).value );
   var ___v2571203 = 0; ___l6715094: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v2571203++;   if (___v2571203 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v4913051 = 0; ___l436838: for ( k=  c -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v4913051++;   if (___v4913051 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l436838;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v7867130 = 0; ___l4140052: for ( k=  c +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v7867130++;   if (___v7867130 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l4140052;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v6350813 = 0; ___l4336653: for ( k=  r -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v6350813++;   if (___v6350813 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l4336653;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v4776713 = 0; ___l2915146: for ( k=  r +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v4776713++;   if (___v4776713 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l2915146;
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
   var ___v4264596 = 0; ___l6403316: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4264596++;   if (___v4264596 % 100 == 0) { await QB.autoLimit(); }
      var ___v7548608 = 0; ___l9332489: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7548608++;   if (___v7548608 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_InitOtherPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rowHas = 0;  /* INTEGER */ var colHas = 0;  /* INTEGER */ 
   var ___v3142314 = 0; ___l4515854: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v3142314++;   if (___v3142314 % 100 == 0) { await QB.autoLimit(); }
      rowHas = Math.round(  0 );
      var ___v2824050 = 0; ___l5553338: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v2824050++;   if (___v2824050 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.56) {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  1 );
            rowHas = Math.round(  1 );
         } else {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  0 );
         }
      } 
      if ( rowHas ==   0) {
         QB.arrayValue(otherSol, [ r ,  (QB.func_Int( QB.func_Rnd() *  5))  +  1]).value = Math.round(  1 );
      }
   } 
   var ___v9005086 = 0; ___l9375561: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v9005086++;   if (___v9005086 % 100 == 0) { await QB.autoLimit(); }
      colHas = Math.round(  0 );
      var ___v1043104 = 0; ___l9139337: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v1043104++;   if (___v1043104 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
            colHas = Math.round(  1 );
         }
      } 
      if ( colHas ==   0) {
         QB.arrayValue(otherSol, [(QB.func_Int( QB.func_Rnd() *  5))  +  1 ,   c]).value = Math.round(  1 );
      }
   } 
   var ___v2063484 = 0; ___l287247: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v2063484++;   if (___v2063484 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherRowClue, [ r]).value = (await func_BuildRowClue(  r));
   } 
   var ___v350910 = 0; ___l5083773: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v350910++;   if (___v350910 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v1873782 = 0; ___l3440488: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v1873782++;   if (___v1873782 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v3003939 = 0; ___l342821: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v3003939++;   if (___v3003939 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v4994206 = 0; ___l2690874: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v4994206++;   if (___v4994206 % 100 == 0) { await QB.autoLimit(); }
      var ___v4276239 = 0; ___l866801: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v4276239++;   if (___v4276239 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v5141189 = 0; ___l2841261: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5141189++;   if (___v5141189 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v3865684 = 0; ___l1131420: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v3865684++;   if (___v3865684 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v5845613 = 0; ___l5423022: for ( attempt=  1; (1 > 0) ? ( attempt <=  80) : ( attempt >=  80);  attempt+=1) { if (QB.halted()) { return; } ___v5845613++;   if (___v5845613 % 100 == 0) { await QB.autoLimit(); }
      var ___v9800230 = 0; ___l6169025: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v9800230++;   if (___v9800230 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
      } 
      sol = (await func_Solve4ToTarget( QB.arrayValue(nums, [ 1]).value ,   QB.arrayValue(nums, [ 2]).value ,   QB.arrayValue(nums, [ 3]).value ,   QB.arrayValue(nums, [ 4]).value ,    24));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  4 );
         var ___v5609066 = 0; ___l6977294: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v5609066++;   if (___v5609066 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v4844159 = 0; ___l6099858: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v4844159++;   if (___v4844159 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v5560088 = 0; ___l9836231: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v5560088++;   if (___v5560088 % 100 == 0) { await QB.autoLimit(); }
      var ___v5404330 = 0; ___l3163297: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v5404330++;   if (___v5404330 % 100 == 0) { await QB.autoLimit(); }
         j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
         t = Math.round( QB.arrayValue(larges, [ i]).value );
         QB.arrayValue(larges, [ i]).value = Math.round( QB.arrayValue(larges, [ j]).value );
         QB.arrayValue(larges, [ j]).value = Math.round(  t );
      } 
      var ___v9610422 = 0; ___l5404251: for ( i=  1; (1 > 0) ? ( i <=  2) : ( i >=  2);  i+=1) { if (QB.halted()) { return; } ___v9610422++;   if (___v9610422 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( QB.arrayValue(larges, [ i]).value );
      } 
      var ___v2936434 = 0; ___l1249112: for ( i=  3; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v2936434++;   if (___v2936434 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  10))  +  1 );
      } 
      tgt = Math.round( (await func_BuildCountdownTarget( p ,    sol)) );
      if ( tgt >=  101 &  tgt <=  999) {
         poolCount = Math.round(  6 );
         var ___v7111263 = 0; ___l9939290: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7111263++;   if (___v7111263 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v7851235 = 0; ___l7928717: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7851235++;   if (___v7851235 % 100 == 0) { await QB.autoLimit(); }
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
   ___v8009512: { var ___v2834046 =  op; 
      if (___v2834046 ==  1) {___v8986410: { 
      ApplyOp =  x +  y;
      desc = (await func_FormatNum(  x))  + "+"  + (await func_FormatNum(  y));
      } } else if (___v2834046 ==  2) {___v5920829: { 
      ApplyOp =  x -  y;
      desc = (await func_FormatNum(  x))  + "-"  + (await func_FormatNum(  y));
      } } else if (___v2834046 ==  3) {___v7397237: { 
      ApplyOp =  x *  y;
      desc = (await func_FormatNum(  x))  + "*"  + (await func_FormatNum(  y));
      } } else { ___v504022: { 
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
   ___v7184888: { var ___v5450637 =  op; 
      if (___v5450637 ==  1) {___v4134844: { 
      OpSym = "+";
      } } else if (___v5450637 ==  2) {___v1201847: { 
      OpSym = "-";
      } } else if (___v5450637 ==  3) {___v3125228: { 
      OpSym = "*";
      } } else { ___v7356914: { 
      OpSym = "/";
    }  } } 
return OpSym;
}
async function sub_GenerateVerifiedKrypto() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 5}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   var vals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var ___v7774496 = 0; ___l6531363: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v7774496++;   if (___v7774496 % 100 == 0) { await QB.autoLimit(); }
      var ___v1730486 = 0; ___l4620659: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v1730486++;   if (___v1730486 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  14))  +  1 );
         QB.arrayValue(vals, [ i]).value = QB.arrayValue(nums, [ i]).value;
         QB.arrayValue(exprs, [ i]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(nums, [ i]).value))));
      } 
      tgt = Math.round( (QB.func_Int( QB.func_Rnd() *  23))  +  3 );
      sol = (await func_FindExprRecursive( vals ,   exprs ,    5,    tgt));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  5 );
         var ___v4114182 = 0; ___l9331058: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v4114182++;   if (___v4114182 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v1585511 = 0; ___l3885292: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v1585511++;   if (___v1585511 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v7990069 = 0; ___l9319206: for ( attempt=  1; (1 > 0) ? ( attempt <=  60) : ( attempt >=  60);  attempt+=1) { if (QB.halted()) { return; } ___v7990069++;   if (___v7990069 % 100 == 0) { await QB.autoLimit(); }
      op = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      ___v3094474: { var ___v3236634 =  op; 
         if (___v3236634 ==  1) {___v8603352: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "-"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v3236634 ==  2) {___v1204526: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "+"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v3236634 ==  3) {___v2892579: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  18))  +  10 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "+"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else { ___v8728689: { 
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
   var ___v2249374 = 0; ___l394555: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v2249374++;   if (___v2249374 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerGuesses, [ r]).value = "";
      var ___v1164547 = 0; ___l3002664: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v1164547++;   if (___v1164547 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v1462138 = 0; ___l7288640: for ( i=  1; (1 > 0) ? ( i <=  cnt) : ( i >=  cnt);  i+=1) { if (QB.halted()) { return; } ___v1462138++;   if (___v1462138 % 100 == 0) { await QB.autoLimit(); }
      var ___v9689769 = 0; ___l8179316: for ( j=  1; (1 > 0) ? ( j <=  cnt) : ( j >=  cnt);  j+=1) { if (QB.halted()) { return; } ___v9689769++;   if (___v9689769 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   j) {
            idx = Math.round(  0 );
            var ___v8682294 = 0; ___l2047449: for ( k=  1; (1 > 0) ? ( k <=  cnt) : ( k >=  cnt);  k+=1) { if (QB.halted()) { return; } ___v8682294++;   if (___v8682294 % 100 == 0) { await QB.autoLimit(); }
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
            var ___v9109651 = 0; ___l4529101: for ( op=  1; (1 > 0) ? ( op <=  4) : ( op >=  4);  op+=1) { if (QB.halted()) { return; } ___v9109651++;   if (___v9109651 % 100 == 0) { await QB.autoLimit(); }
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
   ___v3407524: { var ___v880087 =  op; 
      if (___v880087 ==  1) {___v9183978: { 
      EvalPair =  a +  b;
      } } else if (___v880087 ==  2) {___v1153320: { 
      EvalPair =  a -  b;
      } } else if (___v880087 ==  3) {___v9224177: { 
      EvalPair =  a *  b;
      } } else { ___v7449961: { 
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
   var ___v8379980 = 0; ___l2332546: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v8379980++;   if (___v8379980 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Mid(  sol,    i,    1))  ==  "(" ) {
         openPos = Math.round(  i );
      } else if ((QB.func_Mid(  sol,    i,    1))  ==  ")"  &  openPos > 0) {
         closePos = Math.round(  i );
         break ___l2332546;
      }
   } 
   if ( openPos > 0 &  closePos > openPos) {
      chunk = (QB.func_Mid(  sol,    openPos +  1,    closePos -  openPos -  1));
   } else {
      var spCount = 0;  /* INTEGER */ var cutPos = 0;  /* INTEGER */ 
      spCount = Math.round(  0 );
      cutPos = Math.round( (QB.func_Len(  sol)) );
      var ___v92442 = 0; ___l27106: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v92442++;   if (___v92442 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  sol,    i,    1))  ==  " " ) {
            spCount = Math.round(  spCount +  1 );
            if ( spCount ==   3) {
               cutPos = Math.round(  i -  1 );
               break ___l27106;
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
   ___v585164: { var ___v1751294 =  act; 
      if (___v1751294 == "PAGE") {___v4527279: { 
      modePage = Math.round(  1 -  modePage );
      await sub_QueueTone(  500,    35);
      } } else if (___v1751294 == "MODE") {___v5744758: { 
      await sub_QueueTone(  520,    45);
      await sub_SetupMode( (QB.func_Val(  prm)) ,    0);
      } } else if (___v1751294 == "SOUND") {___v9835851: { 
      soundMuted = Math.round(  1 -  soundMuted );
      } } else if (___v1751294 == "RETRY_TOGGLE") {___v3706981: { 
      retryOnFail = Math.round(  1 -  retryOnFail );
      statusIsError = Math.round(  0 );
      if ( retryOnFail ==   1) {
         statusMsg = "Fail mode: RETRY same puzzle.";
      } else {
         statusMsg = "Fail mode: NEW puzzle on miss.";
      }
      } } else if (___v1751294 == "NEW") {___v5535362: { 
      await sub_QueueTone(  620,    50);
      await sub_SetupMode(  appMode,    0);
      } } else if (___v1751294 == "HINT") {___v4099901: { 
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
         var ___v1232370 = 0; ___l3132238: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v1232370++;   if (___v1232370 % 100 == 0) { await QB.autoLimit(); }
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
         var ___v2790318 = 0; ___l3215542: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v2790318++;   if (___v2790318 % 100 == 0) { await QB.autoLimit(); }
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
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  5))  +  1 );
         hLine = "";
         var ___v8103348 = 0; ___l4368116: for ( hCell=  1; (1 > 0) ? ( hCell <=  5) : ( hCell >=  5);  hCell+=1) { if (QB.halted()) { return; } ___v8103348++;   if (___v8103348 % 100 == 0) { await QB.autoLimit(); }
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
      } else {
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            statusMsg = "Step 1: "  + (await func_ExtractFirstStep(  hintText))  + " (HINT=all)";
         } else {
            hintStage = Math.round(  2 );
            statusMsg = "FULL: "  +  hintText;
         }
      }
      } } else if (___v1751294 == "POOL") {___v3366769: { 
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
      } } else if (___v1751294 == "OP") {___v2544158: { 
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
            var ___v7123259 = 0; ___l6984038: for ( k=  1; (1 > 0) ? ( k <=  exprLen) : ( k >=  exprLen);  k+=1) { if (QB.halted()) { return; } ___v7123259++;   if (___v7123259 % 100 == 0) { await QB.autoLimit(); }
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
      } } else if (___v1751294 == "BKSP") {___v8204008: { 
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
      } } else if (___v1751294 == "CLR") {___v4841523: { 
      if ( roundSolved ==   1) {
         return;
      }
      await sub_ClearExpression();
      await sub_QueueTone(  340,    45);
      } } else if (___v1751294 == "CHECK") {___v2164695: { 
      if ( roundSolved ==   1) {
         await sub_SetupMode(  appMode,    0);
      } else {
         await sub_CheckSynthesisAnswer();
      }
      } } else if (___v1751294 == "MKEY") {___v7863027: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  < 6) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value  +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v1751294 == "MBKSP") {___v9639490: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  > 0) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value ,   (QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v1751294 == "MSUBMIT") {___v2070720: { 
      if ( mathlerOver ==   1) {
         await sub_SetupMode(  4,    retryOnFail);
      } else {
         await sub_SubmitMathlerGuess();
      }
      } } else if (___v1751294 == "CAGE_SEL") {___v8370170: { 
      p = Math.round( (QB.func_Val(  prm)) );
      cageSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cageSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v1751294 == "CAGE_NUM") {___v8067402: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1751294 == "CAGE_CLR") {___v5063964: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1751294 == "CAGE_CHK") {___v184507: { 
      await sub_VerifyCageSolution();
      } } else if (___v1751294 == "CROSS_SEL") {___v3367187: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      c = Math.round(  p %  10 );
      if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
         crossSelR = Math.round(  r );
         crossSelC = Math.round(  c );
         await sub_QueueTone(  640,    25);
      }
      } } else if (___v1751294 == "CROSS_NUM") {___v7561213: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1751294 == "CROSS_CLR") {___v5627940: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1751294 == "CROSS_CHK") {___v3856347: { 
      await sub_VerifyCrossSumSolution();
      } } else if (___v1751294 == "OTHER_CELL") {___v8760361: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      c = Math.round(  p %  10 );
      if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round( (QB.arrayValue(otherGrid, [ r ,   c]).value  +  1)  %  3 );
         await sub_QueueTone(  660,    25);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Hint cell is locked.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v1751294 == "OTHER_CHK") {___v4655617: { 
      await sub_VerifyOtherSolution();
      } } else if (___v1751294 == "HELP_OPEN") {___v7022949: { 
      helpOpen = Math.round(  1 );
      helpPage = Math.round(  0 );
      await sub_BuildModeHelpLines(  appMode);
      await sub_QueueTone(  600,    35);
      } } else if (___v1751294 == "HELP_PREV") {___v4136653: { 
      if ( helpPage > 0) {
         helpPage = Math.round(  helpPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v1751294 == "HELP_NEXT") {___v7023446: { 
      pageSize = Math.round(  14 );
      maxPage = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) );
      if ( helpPage < maxPage) {
         helpPage = Math.round(  helpPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v1751294 == "HELP_CLOSE") {___v5054351: { 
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
   var ___v8609045 = 0; ___l2762783: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8609045++;   if (___v8609045 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v3259977 = 0; ___l1030588: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3259977++;   if (___v3259977 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l1030588;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l1030588;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l2762783;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v4046593 = 0; ___l9964753: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4046593++;   if (___v4046593 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v6480137 = 0; ___l6087572: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6480137++;   if (___v6480137 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l6087572;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l9964753;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v1568072 = 0; ___l7630933: for ( id=  1; (1 > 0) ? ( id <=  cageCount) : ( id >=  cageCount);  id+=1) { if (QB.halted()) { return; } ___v1568072++;   if (___v1568072 % 100 == 0) { await QB.autoLimit(); }
         cellCnt = Math.round(  0 );
         sumV = Math.round(  0 );
         prodV = Math.round(  1 );
         minV = Math.round(  99 );
         maxV = Math.round(  0 );
         var ___v1033801 = 0; ___l4463076: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1033801++;   if (___v1033801 % 100 == 0) { await QB.autoLimit(); }
            var ___v4294209 = 0; ___l7429414: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4294209++;   if (___v4294209 % 100 == 0) { await QB.autoLimit(); }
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
            break ___l7630933;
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
   var ___v1257516 = 0; ___l2419917: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1257516++;   if (___v1257516 % 100 == 0) { await QB.autoLimit(); }
      rowSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v7503936 = 0; ___l6975554: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7503936++;   if (___v7503936 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v911659 = 0; ___l9746303: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v911659++;   if (___v911659 % 100 == 0) { await QB.autoLimit(); }
      colSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v1290636 = 0; ___l5613223: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1290636++;   if (___v1290636 % 100 == 0) { await QB.autoLimit(); }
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
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ var gVal = 0;  /* INTEGER */ 
   ok = Math.round(  1 );
   var ___v7086684 = 0; ___l1787083: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v7086684++;   if (___v7086684 % 100 == 0) { await QB.autoLimit(); }
      var ___v5718396 = 0; ___l2696059: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v5718396++;   if (___v5718396 % 100 == 0) { await QB.autoLimit(); }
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
   var ptsEarned = 0;  /* LONG */ 
   if ( ok ==   1) {
      ptsEarned = Math.round(  120 - ( hintStage *  25) );
      if ( ptsEarned < 20) {
         ptsEarned = Math.round(  20 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "NONOGRAM SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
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
   var ___v6609372 = 0; ___l3974995: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v6609372++;   if (___v6609372 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
}
async function sub_RebuildExprString() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprStr = "";
   var ___v8478255 = 0; ___l8368717: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v8478255++;   if (___v8478255 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v4949085 = 0; ___l8861920: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v4949085++;   if (___v4949085 % 100 == 0) { await QB.autoLimit(); }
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
      var ___v5044458 = 0; ___l6848114: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v5044458++;   if (___v5044458 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  "(" ) {
            openParens = Math.round(  openParens +  1 );
         }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  ")" ) {
            openParens = Math.round(  openParens -  1 );
         }
      } 
      var ___v7624010 = 0; ___l5650129: while ( openParens > 0 &  exprLen < 20) { if (QB.halted()) { return; }___v7624010++;   if (___v7624010 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v1330700 = 0; ___l2204686: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v1330700++;   if (___v1330700 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  1 );
      QB.arrayValue(secUsed, [ i]).value = Math.round(  0 );
   } 
   var ___v4107414 = 0; ___l2223532: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v4107414++;   if (___v4107414 % 100 == 0) { await QB.autoLimit(); }
      chG = (QB.func_Mid(  g,    i,    1));
      chS = (QB.func_Mid(  mathlerSecret,    i,    1));
      if ( chG ==   chS) {
         QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  3 );
         QB.arrayValue(secUsed, [ i]).value = Math.round(  1 );
         exacts = Math.round(  exacts +  1 );
      }
   } 
   var ___v8846381 = 0; ___l6643632: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v8846381++;   if (___v8846381 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value  ==   1) {
         chG = (QB.func_Mid(  g,    i,    1));
         var ___v4233893 = 0; ___l9678931: for ( j=  1; (1 > 0) ? ( j <=  6) : ( j >=  6);  j+=1) { if (QB.halted()) { return; } ___v4233893++;   if (___v4233893 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(secUsed, [ j]).value  ==   0 & (QB.func_Mid(  mathlerSecret,    j,    1))  ==   chG) {
               QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  2 );
               QB.arrayValue(secUsed, [ j]).value = Math.round(  1 );
               break ___l9678931;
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
   var ___v2352853 = 0; ___l1286169: for ( i=  1; (1 > 0) ? ( i <=  60) : ( i >=  60);  i+=1) { if (QB.halted()) { return; } ___v2352853++;   if (___v2352853 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(helpLines, [ i]).value = "";
   } 
   helpLineCount = Math.round(  0 );
   ___v7105619: { var ___v9357268 =  m; 
      if (___v9357268 ==  1) {___v9450777: { 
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
      } } else if (___v9357268 ==  2) {___v19672: { 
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
      } } else if (___v9357268 ==  3) {___v2374877: { 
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
      } } else if (___v9357268 ==  4) {___v2498592: { 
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
      } } else if (___v9357268 ==  5) {___v2434455: { 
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
      } } else if (___v9357268 ==  6) {___v6080847: { 
      await sub_AddHelp( "CROSSSUM (Mode 6) - 4x4 Kakuro");
      await sub_AddHelp( "Fill open squares with 1-9 so each");
      await sub_AddHelp( "row and column adds up to its clue.");
      await sub_AddHelp( "1. Tap an unshaded cell (.).");
      await sub_AddHelp( "2. Pick 1-9 from the 2-row keypad.");
      await sub_AddHelp( "3. CLR clears the selected cell.");
      await sub_AddHelp( "4. HINT reveals Row 1 sum.");
      await sub_AddHelp( "5. CHECK SUMS awards +150 pts.");
      await sub_AddHelp( "6. Mismatch triggers RETRY or NEW.");
      } } else { ___v1654732: { 
      await sub_AddHelp( "OTHER (Mode 7) - 5x5 Nonogram");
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
   var ___v7793964 = 0; ___l4768893: for ( i=  startIdx; (1 > 0) ? ( i <=  endIdx) : ( i >=  endIdx);  i+=1) { if (QB.halted()) { return; } ___v7793964++;   if (___v7793964 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v6457695 = 0; ___l5991089: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  src))) : ( i >= (QB.func_Len(  src)));  i+=1) { if (QB.halted()) { return; } ___v6457695++;   if (___v6457695 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v127082 = 0; ___l9258927: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v127082++;   if (___v127082 % 100 == 0) { await QB.autoLimit(); }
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
         break ___l9258927;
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
   var ___v9413773 = 0; ___l4082065: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v9413773++;   if (___v9413773 % 100 == 0) { await QB.autoLimit(); }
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
         break ___l4082065;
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
      var ___v4353855 = 0; ___l1203681: while ( evalPos <= (QB.func_Len(  evalSrc))) { if (QB.halted()) { return; }___v4353855++;   if (___v4353855 % 100 == 0) { await QB.autoLimit(); }
         ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
         if ( ch >= "0"  &  ch <= "9" ) {
            numStr =  numStr +  ch;
            evalPos = Math.round(  evalPos +  1 );
         } else {
            break ___l1203681;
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
   } else {
      pgLbl = "Pg1";
   }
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
   } else {
      await sub_RegisterBtn(  8,    50,    110,    32,   "CAGE" ,   "MODE" ,   "5");
      await sub_RegisterBtn(  123,    50,    110,    32,   "CROSSSUM" ,   "MODE" ,   "6");
      await sub_RegisterBtn(  238,    50,    114,    32,   "OTHER" ,   "MODE" ,   "7");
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
   ___v6053361: { var ___v3718641 =  appMode; 
      if (___v3718641 ==  1 || ___v3718641 ==    2 || ___v3718641 ==    3) {___v7136968: { 
      await sub_DrawSynthesisUI();
      } } else if (___v3718641 ==  4) {___v1497841: { 
      await sub_DrawMathlerUI();
      } } else if (___v3718641 ==  5) {___v9955139: { 
      await sub_DrawCageUI();
      } } else if (___v3718641 ==  6) {___v6838495: { 
      await sub_DrawCrossSumUI();
      } } else if (___v3718641 ==  7) {___v8797680: { 
      await sub_DrawOtherUI();
    }  } } 
   var ___v4691584 = 0; ___l6967366: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v4691584++;   if (___v4691584 % 100 == 0) { await QB.autoLimit(); }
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
      var ___v9536036 = 0; ___l1694102: for ( i=  helpBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v9536036++;   if (___v9536036 % 100 == 0) { await QB.autoLimit(); }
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
}
async function sub_DrawCageUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var codeStr = '';  /* STRING */ 
   sz = Math.round(  66 );
   var ___v4329953 = 0; ___l1336771: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4329953++;   if (___v4329953 % 100 == 0) { await QB.autoLimit(); }
      var ___v3219835 = 0; ___l7039248: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3219835++;   if (___v3219835 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v9930427 = 0; ___l3627661: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9930427++;   if (___v9930427 % 100 == 0) { await QB.autoLimit(); }
      colHdr =  colHdr + "  "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossColClue, [ c]).value))))  + "   ";
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,    colHdr);
   sz = Math.round(  56 );
   var ___v5640701 = 0; ___l5318393: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5640701++;   if (___v5640701 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v9867640 = 0; ___l7090159: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9867640++;   if (___v9867640 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v8420340 = 0; ___l7032635: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v8420340++;   if (___v8420340 % 100 == 0) { await QB.autoLimit(); }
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
   sz = Math.round(  46 );
   var ___v4986928 = 0; ___l7484153: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v4986928++;   if (___v4986928 % 100 == 0) { await QB.autoLimit(); }
      gx = Math.round(  68 + ( c -  1)  * ( sz +  4) );
      QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( gx +  14 ,   124,   QB.arrayValue(otherColClue, [ c]).value);
   } 
   var ___v5416783 = 0; ___l5270962: for ( r=  1; (1 > 0) ? ( r <=  5) : ( r >=  5);  r+=1) { if (QB.halted()) { return; } ___v5416783++;   if (___v5416783 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  148 + ( r -  1)  * ( sz +  4) );
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 10 ,   gy +  15,   QB.arrayValue(otherRowClue, [ r]).value);
      var ___v6260581 = 0; ___l3860546: for ( c=  1; (1 > 0) ? ( c <=  5) : ( c >=  5);  c+=1) { if (QB.halted()) { return; } ___v6260581++;   if (___v6260581 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  68 + ( c -  1)  * ( sz +  4) );
         ___v1630641: { var ___v2741506 = QB.arrayValue(otherGrid, [ r ,   c]).value; 
            if (___v2741506 ==  1) {___v1842507: { 
            ch = "#";
            } } else if (___v2741506 ==  2) {___v4944093: { 
            ch = "X";
            } } else { ___v1302785: { 
            ch = "";
          }  } } 
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    ch,   "OTHER_CELL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   await sub_RegisterBtn(  8,    422,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    422,    226,    48,   "CHECK GRID" ,   "OTHER_CHK" ,   "");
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
      var ___v9406720 = 0; ___l4611353: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v9406720++;   if (___v9406720 % 100 == 0) { await QB.autoLimit(); }
         bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
         await sub_RegisterBtn(  bx,    256,    bw,    58,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   } else {
      cols = Math.round(  3 );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v3994963 = 0; ___l5232410: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v3994963++;   if (___v3994963 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v5164636 = 0; ___l8363434: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v5164636++;   if (___v5164636 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( cellH +  gap) );
      var ___v9571089 = 0; ___l9416182: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v9571089++;   if (___v9571089 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  21 + ( c -  1)  * ( cellW +  gap) );
         ___v9143720: { var ___v9752730 = QB.arrayValue(mathlerMarks, [ r ,   c]).value; 
            if (___v9752730 ==  3) {___v5538011: { 
            cellBg = Math.round( (QB.func__RGB32(  46,    138,    72)) );
            } } else if (___v9752730 ==  2) {___v9528357: { 
            cellBg = Math.round( (QB.func__RGB32(  184,    146,    36)) );
            } } else if (___v9752730 ==  1) {___v7412664: { 
            cellBg = Math.round( (QB.func__RGB32(  62,    68,    80)) );
            } } else { ___v6068705: { 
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
   ___v7639350: { var ___v7548702 =  act; 
      if (___v7548702 == "PAGE") {___v3150486: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v7548702 == "MODE") {___v1142836: { 
      if ((QB.func_Val(  prm))  ==   appMode) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v7548702 == "SOUND") {___v7963514: { 
      if ( soundMuted ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  145,    52,    52)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      }
      } } else if (___v7548702 == "RETRY_TOGGLE") {___v1983292: { 
      if ( retryOnFail ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v7548702 == "NEW") {___v5853525: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v7548702 == "POOL") {___v8329127: { 
      if (QB.arrayValue(poolUsed, [(QB.func_Val(  prm))]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    42,    54)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      }
      } } else if (___v7548702 == "OP") {___v3018410: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v7548702 == "BKSP"  || ___v7548702 ==   "CLR"  || ___v7548702 ==   "MBKSP"  || ___v7548702 ==   "CAGE_CLR"  || ___v7548702 ==   "CROSS_CLR") {___v9477295: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  148,    54,    54)) );
      } } else if (___v7548702 == "HINT") {___v7895440: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } } else if (___v7548702 == "CHECK"  || ___v7548702 ==   "MSUBMIT"  || ___v7548702 ==   "CAGE_CHK"  || ___v7548702 ==   "CROSS_CHK"  || ___v7548702 ==   "OTHER_CHK") {___v1131607: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } } else if (___v7548702 == "CAGE_SEL") {___v326304: { 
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
         ___v4042464: { var ___v2907616 =  cid; 
            if (___v2907616 ==  0) {___v5876568: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    42,    56)) );
            } } else if (___v2907616 ==  1) {___v9033315: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  46,    40,    62)) );
            } } else if (___v2907616 ==  2) {___v460901: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    52,    56)) );
            } } else { ___v2859663: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  52,    46,    40)) );
          }  } } 
      }
      } } else if (___v7548702 == "CROSS_SEL") {___v7493821: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   crossSelR & ( p %  10)  ==   crossSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v7548702 == "OTHER_CELL") {___v2475014: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if (QB.arrayValue(otherGrid, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    145,    195)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v7548702 == "MKEY") {___v7755434: { 
      if ( prm ==  "+"  |  prm ==  "-"  |  prm ==  "*"  |  prm ==  "/" ) {
         GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
      }
      } } else { ___v617176: { 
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