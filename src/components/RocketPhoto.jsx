import React, { useEffect, useRef } from 'react';

// On scroll, the person in the hero photo crumbles into dust from the
// legs upward, the dust gathers into a small paper rocket, and the
// rocket travels down the page like a guide while the sections load —
// forming a thin rotating dust ring around Projects on the way.
// Scrolling back up reverses everything.
// Dust is person-only: a bitmap of the cutout silhouette plus colours,
// pre-sampled from chanaka-cutout.png (90x120 grid) and embedded below,
// so no canvas pixel reading is needed (works from file://).
// Regenerate PERSON_BITMAP_B64 / PERSON_COLORS_B64 if the photo changes.
const COLS = 90;
const ROWS = 120;
const PERSON_BITMAP_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAD+BwAAAAAAAAAAAP4/AAAAAAAAAAAA/P8BAAAAAAAAAADw/wcAAAAAAAAAAOD/HwAAAAAAAAAAgP//AAAAAAAAAAAA/v8DAAAAAAAAAAD4/w8AAAAAAAAAAOD/PwAAAAAAAAAAgP//AAAAAAAAAAAA/v8DAAAAAAAAAAD4/w8AAAAAAAAAAOD/fwAAAAAAAAAAwP//AwAAAAAAAAAA//8PAAAAAAAAAAD8/z8AAAAAAAAAAPD/fwAAAAAAAAAAwP//AQAAAAAAAAAA/v8DAAAAAAAAAADw/wcAAAAAAAAAAMD/HwAAAAAAAAAAAP5/AAAAAAAAAAAA+P8BAAAAAAAAAADg/wMAAAAAAAAAAID/HwAAAAAAAAAAAP5/AAAAAAAAAAAA+P8DAAAAAAAAAADw/w8AAAAAAAAAAOD//wAAAAAAAAAA4P//DwAAAAAAAADw////AAAAAAAAAPD///8PAAAAAAAA8P////8AAAAAAADw/////w8AAAAAAOD//////wAAAAAAwP//////AwAAAAAA//////8fAAAAAAD+//////8AAAAAAPz//////wMAAAAA8P//////HwAAAADg//////9/AAAAAMD///////8DAAAAAP///////w8AAAAA/P//////fwAAAAD4////////AQAAAOD///////8HAAAAgP///////z8AAAAA/////////wAAAAD8////////AwAAAPD///////8PAAAAwP///////z8AAACA/////////wEAAAD+////////BwAAAPj///////8fAAAA4H///////38AAACA//n///+f/wEAAAD/4////3/+BwAAAPyP//////kfAAAA8D/+////x38AAADAf/j///8f/wMAAAD/8f///3/8DwAAAPzH/////+E/AAAA8B/+////g/8AAADAP/j///8P/gMAAAD/4P///z/4DwAAAPzD/////8E/AAAA+A//////B/8AAADgf/z///8f/gMAAID/8f///3/4DwAAAP7H/////+E/AAAA8B//////j/8AAADAf/z///8//gMAAAD/8f/////4BwAAAPzH/////+MfAAAA8B//////j38AAADA//7///8//wMAAAD/9//////8BwAAAPyf//////sfAAAA8D/+////438AAACA//j///+P/wEAAAD84////3/+BwAAAODH//////kfAAAAgB//////xx8AAAAAfPz///8fHwAAAADw8/////9+AAAAAIDv//////sBAAAAAL7/////7wMAAAAA+P//////DwAAAADg//////8/AAAAAAD///////8AAAAAAPz//////wcAAAAA4P//////DwAAAACA//////8fAAAAAAD8/////x8AAAAAAPD/////fwAAAAAAgP//////AQAAAAAA/v////8DAAAAAAD4/////w8AAAAAAOD/////HwAAAAAAgP////9/AAAAAAAA/v////8BAAAAAAD4/////wMAAAAAAMD/////DwAAAAAAAP////8/AAAAAAAA+P////8AAAAAAADg/3///wMAAAAAAID///3/DwAAAAAAAP7/9/8fAAAA';
const PERSON_COLORS_B64 = 'CBcfCRsiChkhEiInKjo7P0tIDyUrCh8pBBggAxEaBBAZAhUeARIbBx4lECUrITExGi00DSIrBBMdBhoiBx8lBxYeBhUdBBAZAw0WBA8ZBhcfBx0kFiMoGCgxEis1CSEpDCQtCSYtCSYuCCErBhkjBRQeBBIZBAwWAg8YARAYAA4XEBwhECQuDiYuDCcuCyYuBx0nCBcgBxwjBRYfAw4YBBEYAQwUAggSAQkTAQ4WBBMbEicvDys0CictCRskCBMeBxcfBREcAgYRBxYfBA8ZAwgSAgcRAggSAgkTAgoSAxAZDR8mChkgChQeCxwnCRwnBREbCRwlBhQfAw8bBxoiBRAZBAkUAgcRAQkRAAoTAgsWCBIWFyYvCBUfDh0lDCYwCSYwBx4nAxkiDiQtDCEpAx0mAhYiAxYgAREaBRAXICAhBA0WBBIYDiMrMjxBOj8+FR4hHiIkJiYoJigtChckAhckJSgqOS4sMy0qKyglSzktd1A7FyAhAhofECMqcGZkxKCStIx8vI56ypuFu495lnJihGNUrX5mzJV3wIVmtXpTqW1Iilw7NDQsDyEmKjI6fnBq166c16iT3aqU4bCZ4bKV57KU6bCR3aKD1Jl7y5JwvIBcrnFOmGVCRjwxJy8tR0NDhnJo0qeVzZ2J0aCJ2aqT2aSL15+F2qaK05x+zZJzwYdluXtWrnBOo29NiGhQSUM5e3FmuJqK2KqY26yX3q6W57ab6bSd3KaO3KmR4ayR2Jx8z5R0woxvqHRUnm5Qo3tgcV9MmYl7yaiYtpSKdWVgfG5pfW1mqoBv26SM3aeQzpqDiGpbWk5JUUZEeFpIjGRNoHdfbFZCj2FNx4Nuu458wqSUo4BvZVBJKyssCRIYNiEfn2lUx4xshFNALSAjGSAmSzs1gFxGnHRbk29YglxDy4VoxH9n6qGL05yHwZ2Luo97hVxUdFNQdVlVhFxWqnZg1JN1h1E7j2NXoXdriF9TfVFEoXRal3NXilxFwntfyX9n45+Mvnxpxp2M0qiWyZqHyI97zJSAy5eB16KN4aOKpGVJr3de1JyCzpR2xIpttX1hn3Val2hTwHRdvXVd05WBzYp3zKOT27Ce4LGc3qyX36mW4KyX262d4qSRsW5Tr3NZ2aGG156E1px+xIxsoHdekmVRwXde0p6K2J6IvZOD16qW4rKf57em3aeW0JaE4q2e7LOj05V/rW1Y15yE3amQ0Jl8xoxrnXdfhF1Mv4NkyZuHro1+0KGK3KqW3qaSzpB90ZeEqXNowZCApHNnpGZUzo902qaO0Zt+wIhqi2tYelhKjHhuzJ+H06GI0Zh+vYp5soN4hFZTmWtjWDs+XkE/o3Viy5R4ypd3t4VoZk9GSEhLrY6Czp2Dzpl+eFNKiV9Zq312q3pxk2JhYUFEPi0vsYJrxZBvh2NTJSguQUNIpYFuz5t/oHFcmWtn06ql1aqfyJaMnGtllGZVsn9lhWFSJyoyBhgiBBkqSUJEsn9nxI9zz5mIwXx+vHd+rGNmrXJkwItxs3liVEE9BBglChkjCSMzEic2fF9WzJqB0Z6FqXdrhVxXqHhqyJJ5xI50iGBTISUuAhEfMkVRAyE1HCo7jXFp1qKN26ya16aW1qSUwY57hmRYJSszARMnBBAfN0JJmIeNJzJDARIpFik6V1RbaV5iWE1SU0ZQPDhGDR0uAxgrARIlMTY7YV5jpomQtYp/MjdFAh82BSM4CCE5AR41ARwzARoxARowARImIic0elBJUExaoq7Awsjeg2x5xpCAtYh+TkxYARw1ARwzAR4zARoxARguEh4yU0FHnWZfc0I/VVNkvMncy9bt1+P8e2+DonNpzZuKxJGEfmNkRUNNGCk9LjNBYklPkmJcq3BlqG5iYzk4hIiguMbcpbTHm6i8v8zm0N341uL4y9nznKC8hFpay5eExY+Az5SDyJCBsYF3uYN2uX9vsnlpsHdqpGhbelddrrvarbzTp7bLr77Xq7jTprbQucbevsznxdb2x9f0zNry0t/zxNHqwc3qfl5qsXltx5F/w419x5F/x5GAwox8uoV1tYBxt39xnF1UnpGkucztssHdpbPKqbfRrLzYuMnqq77dnazHuMjivcznzd36x9f0wNDtxdPw0d/22eb4wMzly9z3o5msj1FOxI18x5B/xo59xo98xI17wIh6wIl6unxrom1ousblvszmoq7JpLPMq7rUpbXQrL3euMvrvM/vqLnWoLHMv8vmxdXxyNn3wtHvxdTww9LuwdHtzdv1xdHrmaS+r7vUwc7mvcjko4KOuH1wypSAyZF9w4x4xo96zJeCyZF8voFwtaS0u83uqbXNjpm2mabDqbnUp7jTprjXrsDgvM7rt8nossbrqLvbm6zHws/ry9r4ytn3xdPwwtHuv8/sw9LuxNPwyNbyv8zomKTFj5y+orDStcLir7vZuMTjv628xox405yD0ZmC1J+I1Jp/zJiJyMDQs7/cpbDOqrnaqbnbprTWq7raqrnWqrvZsMLis8Tlvs3tusvqtMjnssjpoLPQlqS8x9Xv1OT8xNPvxdTwxNPwvc7qu8zpwNDtxdPxu8roqbjZssPks8Pns8PmssPmr73fsLvbxdX1wq21yox01J2G1JqAz6CTx8fasb7bp7LPtMHitcPls8HkvMrrvczsvMzstMblt8jnu8vqu8rqu8rqucjotsfmrsDgqbzcn67Koq/Cy9ju1+b8ydfxwdDqx9XvxtXuwNDsu8rpu8nqwtDuw9HvxNLxytjzwc/twtDwxdPywtHwusfotsPivc3swaqzy412zZ2QwMLYr7vYs77Zu8joucfpt8bnv83twM7twM/uwtHwv8/tvMzqvMzqwM7tvczsu8rpuMfntMPjr7/fqLnZs8LX3er9zdryy9jxw9Dqy9nxwM/pxNLvxNPvt8bmvs3rxNLwxdLwytjzydfywM3twc7vxdPxxtXyws/vuMbmv9DxxbXCwMDTt8XjusflvMvru8npvcvrw9HwxNLxwc/uwc/uv87tvMzru8vpvMzrxNLwwdDvvMvrvszru8rptMTis8Lfs8PZqLnJ1eL21eL2z9vxy9jxw9HqydfwusnlxNLvydbzu8rpvMvrw9HuwdHtxNHvydfyxtPwvMnrvsztwc/vwtDvwtDvw9Dvt8jjvM3kwc7qvczsvcvsv87txdPxxNLxwM7twM7twM7tv83twM7tv8zsvs3sxdPxw9Lwvs3rxdLtxNLtt8fiusnit8ffu8zgprTB0N3w2eb7ztvx0d7zydbwxdPswM/pvMzowtHtx9TywM/tvc3rwNHuwdDuwdDtwtDtydbxxtTwwM7tvMvru8nqvcrrusjqtsPbwdDmucjmu8rqwtDvxdTyw9Lvwc/twM7tv87sv83svs3swM7svszrvszsxtPwxdPxvcznytfwxNPsusnjwc/nvczluMjesb/Q3+z90N3zydfx0N3yyNbvyNbvusnmwdDtwdDtxdPxwdHtv9DtwNDtv9Duv8/twc/twc/sxdPvyNbxydbxxdLvvcrruMbmxNLrydjwvs7rxtXxxdTww9HuwdDtwdHtwM7svs3sv83tv87suMjntsfmt8jnxdPvy9n0usjkz9zyxdPrvMvlxtTrv83mucngvs/kqrfG0t/x1OL2z9zyxtTvydbtytjvw9Hru8rmw9HuwtHvxNLwv9DtwNDuwNDuv8/tvs7sv87swc/sv83rv83rx9XwztrzwM/su8noxdPsydfuusroxNTwwtLuwdHtv8/swNHuvs/tvczrvszsw9Lwvc3rtMblrsDgusro0N31usnlzNnvyNbrvszmx9bsv87mvMvjucngtsXZzdjr3er9zdvwzNnyxdLuw9Hqytjvu8rlvMvowtHuxNLxw9Hvv9Dtv9Dtv8/tv8/tvs7rvs7rwM3rv87rvMvpvMrpx9XwwtHtwM7qxdTtxNLstcXkt8jmwdHuwNHuvM7rv9DtvtDsvszrvcvqxNLwxdPwvcvpwdDstMTjxtTwvMvnxdTryNbrvs3mx9TqwM7mvMzjucriwdHmsL3K0N3w0d71zNnxydfxw9LtvMrnxtXvusjkwtHtxNLxxNLxxNHww9LwwNDuwM/tv8/tvs7svs7rwM3rv83rv8zrvMrpwc/rxNLuxtTt0d70xdPtv87suMjmuMnmv9Htu8zpvs7rvs7svs7rvs3rwM/sytjzucjlw9LtydfywtDtu8rmvs7nxtTrusjjw9DnwM7mvs7lu8rivszhusfX3uv9zNnxy9jyx9XvxNLttcPjtcTkwc/ryNXwx9TwxNLxxdPxxdLxwtHwwdHvwdDvv8/tv87swM3sv8zrvszqvcvpu8roxNLvydbvztrwxtTvvMzqvs7svMvqvs7svMzqvs3rv87svc3qv83su8rnxNPuwM7suMbk0N71vcvnucjkvsznvsvktcLewM7mwc7nvs3mvczjvszix9XqrbrJ097w2eb6ytfwytjxw9PuwtDst8Xkr77fxtTwytfxyNbxx9Txx9PyxNHxw9HwxdHwwtHwwNDvvs7sv8zrvszrvMrqu8npucfow9HtzNnxytfwxtPtucnov8/twM/twM/uwc/uxtTxyNTxxtPwxdLwxNHtw9Htx9TwtMLhydbyusjkssLfu8rmsb/btMLdv83mwc/ovMvkv87lwM3jw9Hosr/R1N/00+D0yNXuyNbwxdTwwM7sucfmscDhwtHuytjyxdPvxNLvx9TxxNHwxdLwxtPwxdLxwM/uv87sv83rvcvqusjpu8npusfovszqyNTux9PuxdPtvszrw9HwwtDvwc/uw9Hvydbxy9jzyNXyydXyytbyydbxzNnzx9TxwtDtv83qs8LftMPgq7nWt8Xhvs3mw9Hpvcvkwc7mv8ziv8zkvsvg1uP8yNbuyNbvytjxxdTvvczquMXmsL/hwNDtwtHtwM/sxdPxxtTxxtLwx9Txx9TxxNLwv8/uv87sv83rvMrpusjou8npvcvpvMrpwc3oxtPoyNXsvMzqxNLwxNLwwc/vwtDuxtPvytjyyNXxxtTxyNXyxtPwztvzzdnzvszqwM7rs8Ler73aqbfVuMfkv87qxdPrvsvkwtDovszkws/mytjutcDNyNPp1uL8xdPuvczpxdPvxNPwu8rotsXmqbrcuMnoxdTvx9byw9Lvw9HvyNXxydfyyNXyxNLvv8/uwM7tv83su8rpusjpusjovMrpvszrv8vmwM3fx9Tqv87sxdPxxdPxwtHwwtDuydbyxNLvxdLwwtDvws/uwc/uyNXvx9Tvvczqu8rnssDdqrjVpbPRu8vov8/qxtTsvsvkxtPrvs3lxdPoydfuucbUyNTrz9v3yNXwvczqtcTlvs3svMvqtcblprfYp7natsnqssTlvs3rwM/sydnxytnxyNbzxNLvwM/uwM/tvs3ru8vpvczqucfnusjovs3qxNDqydbvxNLsv87sxdPxxdPxw9LwxNLuydfyxdLwxtLxwtDuvs3svczqvc3rwM/ttsXiscDds8LeorDMpLPRusrnwM/sx9Tuvszmytjuwc/mwtHlu8rhvMnZyNXuyNXxxtPwwtDttcTkt8Tlt8fntcXlrbzdpLbXpbneu83rwdDsx9bwy9ryytjyx9TyxNHwwtDuwc/twM/sucnowM7svcvqtsTlusnpzNjxy9jww9HrvMvpxNPxxNPxxNLxxNPvx9XxxdLwxdPxwtHvv83svczrvMzqwM/srbzYqbjVobDLj525p7bVuMjlxtTvyNXvw9DpxdPquMXfvcvgucffx9Tnzdz4x9TwxNHuws/ttsTkt8XmssHir7/hqbjaobTWt8nqw9TvwtLuzdr0ytnyydbyxtPxwtDuwc/swtDtwtDtusnnvczqw9DuvMvqtcTlzNjwz9vzxtPuucbmvczrxdTyxdPxw9HuydXyxdHvxNLwwtLvv8/svs3ru8rpvs3ss8HesL7bn67JkKC6qLnYt8fnwtDsv83puMfivMriucbgvsziucfg0d70ws7izNv6xdLvws/twc/uuMbltcTkscHhr77gprTXp7jZvs/uucvqx9fyy9jzydfzxtPxwc/tvMzpv83rwtDtxNLvvcvpu8nows/tvszrusrpy9fwz9vzxtLtusjovMrqwtHwxdPxwM7sxdLxwdHvw9Hvw9LvwNDtvs3sucfouMfntcPgsL/ZtMLdmanCna/Nq7vdtcTls8Hhv83pucfgvsvmvMjhuMfi1OH3sLnHyNXpxdTzw9Duwc7twMzsvMrqtMPjssHjrbvdoK7Rnq7PucvrucvqwNHvx9byx9XywdDuuMjot8fmv87rwM/sxtTww9Dut8XmwM7tvczstsbnydbwyNTwwMvqucfnwM/uw9LxxNPxwc7tw9Dww9Hww9HvwdDuv87svcvrucfotMLisb/bsL7YscDZlqS+laXHrb3itcTltMPixNLutMHdxNHrt8PcvMnl1uL3srvIx9PqvszrwM7sws7tvcrqu8vrtsXls8HjsL7hnqvNh5W1sMTltMnptsrqu83uucnqu8rssMDjt8bowtDuwM7txtLxxNLvusjouMfov8/tusrqx9PuytXxxM/suMfnwtHww9Hww9Hwt8bousnqvs3tucjqucjpvMrsvsztuMfnsL/dsL7YsL7YssHbkZ+5jJy9rb3isMDiu8rowc/rtMHdyNTusr7ZwM3o0d7ytL3Lztvyvsvnucfow8/uvMrpuMjot8fossDissDln67Qq77gs8jtscXorcHktMTmtcbnssLkv87txdLwwM/uw9Hvw9Hvv83ruMfoucfovczsy9fxzdnywc3quMfmwM/uwtLwwM/uscHjs8Llr7/iscLktcbnu8vsv87vscDdqrrUrr7Wrr3WtsbgkJ21gZCuqbrhscHjvs7rucfkucfjx9PsrrvYxtPsydbos73M0+H8x9TutMLkwc/uusjptcXmt8jpr8DhssLnn7DUssfvsMXoq7/jusvss8TltcbmwtLvxdLxwNDuwNDtwtDuwc/tvcvqusjpt8bnx9PuxtPvvcrousnovc3tusvrvMzsrr/gs8Plr8DisMHjt8fpu8rsvs3ur7/aqbrSqrrTrLvUssHbpbbbssHjvMzptsTjwtDsv83msL7bytfvv83fs8DPxNHo0uH8ydfvuMflvMvru8rqtMXlt8for8HjrsLop77jsMXpr8TnvM7tssTluMnpw9Pww9LxwdHuwNDuwNDtwdDuvcvrvcrrucnows7owM7jwc/qv87twtLwt8rqucvsscHitcbnusrrt8fpu8ztu8vsvczts8Tgq7vTq7rTsMDarbvWnK3OscPktMTjusjoxNHtucfitsThxtPqucbausjYxdHp0uD7y9nyw9LsssLju8nqscLjs8PluMjroLPVqb7gtMnuuMvsuc3sscXlu8zrw9PwwtLvwtHuwdHuvs/sv9Dtvs7tvMrqu8vpvsvkucfextTuwdDuw9Lxvs7utsjpr8Hhrb/fvc7uv8/uwdHxt8fousvrtcflrb3WrLvVtcXgqbfOlqnHrsLnscPkv83swM7qucjju8njw9DmtMPZwc/ix9Ps0+H8y9jxydjxt8fmt8bnscHjscLjwdP2pbbVscTlt83xvtHvtcrqssXlvMzswtLvwtLvwtLuwtLvvc/svc3rv8/tvMvpucnnxNPsytfzws/rv87sw9PwwtDvusvqtMXmq7zbrr/gu8vsucnrssPkusvqu83rrr3XrLrUtcXfp7TKq73hs8Tlv87rusnkv87pv8zlwM3ktcLbw9DmyNbvzdv2v83oxdLuxdHussHjsMDiscLjv9Hztcvruc/vvtHwssfntMbnvMztwNDtwdHtwdHtwtLvv8/svc3rvs/svs7sucnnytjxydfxv8zpu8npwtPwwNDtwdHuusrqs8PjqrrZsMHiq7zerr7gtsfns8bnrL3arLnTssDbsb7Yo7TVtcfnuMjnusvmwc7ox9PqusfgtsTcxNLotMHQydfwydfyyNXvxtPvyNPwt8Tlq7zes8Tnrb3eucvmw9n5vdHwu87ussXmt8jpvs3uv8/uv9DtwdHuw9LvwdDuvczqvc3qvc7ru8zpytjwzdrzxNHttMLjwdDuwdLuvs7rv8/susnprr7dr7/fsMDiscDiscPkrb/hrr/gr73XsL3XusfioLHQus3usMPiwdHsxNDoyNPqtcHcvMrjwtDntcHSztz2yNbxxtPvw8/twc3sws/srbzdtcbqqrrbu8vnxdn5vtHwuMvrs8bnusrrvs7vv9Duv9DtwdDtwdHuwtHvvs3rwdDtvc3rusroz9vz0Nz0xtPts8Dhvczqw9Pwvszrvs3rvs7stcTkrrzbssHjssLjssPkscHjr8DhsMDctsTes7/Zr8HmtMfmusjlyNTsxdHpv8vmv8vlxNHptcLU0uD7yNbwxNHuwMzrv8zqxdLvu8nnrL3gqbnbxdr6vtLxtcjptsfou8ztvs7tvtDtv8/twdDtwtHuxNHvwdDtwNDtxNPwucnox9TuzNjyxdLttMLjt8blwM/tvszsv8zswc/tvMvrsL/er77dtMPks8PkssTkr8Hir8DeuMfgrsDhtMXmuMbizNjwvsvku8njv8znw9HptcLU0uH8yNXvxdPuwM7rvszqvMrpwc/trrzexNn5vdLwtMfouMnqvM3tv8/uvtDuv9DtwdDtw9HuxNHuw9Huv9Dsw9PvwdHuy9fw0Nz0xdLtusjot8bkucjmv87tvMvqvMvqu8rptcTkr73btMPhtcTktMPkssLjscLhtMLcn7DNs8PjyNTsx9PswM3mxNHqwc/owM/lt8PW1OP8ytbxxdLuv83qu8rot8blusnotsXjxtr7u8zstsnpu83swdLwwtTwwNLvwdHtwtHuwtHuxNHuxdHuwdHtwtHuwtHuzdnxy9jxvcvnt8bmvMzqucnmusnnvs7st8bmtMPiuMfms8LhsL/ctsTltsXktcTktMXku8vnkqG/usrn0NvyytbuyNXswtDowM3mwM7ltsPW1eP8x9TwwtDtv83rvMvou8vovMvpu8rntsfmytz8ucnrusrrv9DvwdLvwdLvwdLvw9Hvw9Huw9HuxNLuxdHuwtHtwdHtwtHtxNHrwtDrvszpt8fmu8rpv87ru8rousnmvc3ru8vpusrot8bmsL7btMLft8bktsbltcXlvc3qr7vSy9r2y9fuxdLqw9DoxdLrxNLrvczhtcLUwtDl1eT8yNXwxNLuv87qvs3rusnnt8bkwtLxvM3rx9n6t8npu83swNHvw9TwwdLww9LwxdLvxtLuxdLuwtLuxdHuxNHuw9HuwtLtytbtxtPkydXrvs3rwNDtvszqvs3ru8vousrnvczqv87tu8rqtMPhsb/atcTit8Xmt8Xlu8rqsr7X0d75zNjvx9Tsx9Psytbuwc7oucjdtsLSwc3j0+H8x9TwwtDtvczpvs3qvMvptcTjw9P0tMLevc3qwtT0usvrv9DuwtPww9TxwtHwwtHvxNLuxdPuxdLuw9LuxdHuxdHuxdLvw9HtxdHpw9DjxdLqwM7rwNDswdDtvczqusnovMvpucjmusjnvs3suMjmscDcs8Let8bjuMbkucjos8Hbs8Hb0t/5zNjvxdLqxtPrydXuwM3musjetcLSwMzj0uH8x9Xww9Huv83rvszqv83rtsbkvs7vucbivc3owdLzvc3swdLvw9Txw9Pxvs7uwdHvxNPuxdLuxtLuxdHvxtLvxNHuwdHsvczpyNXu0NzyydXsvczpvczpwtHtwNDrvMzpusjou8nousjnusnnu8ros8HfsL/at8bgucfkuMflt8bht8Tdztz2xtPrws/oydXuyNTtvcvku8nftsPTvMjfzt78xdTwxNLvv83rv8zrv8zqvcvnusnptsXhvMzow9T0vs/swtLwx9bzwdHwu8vrwdHvxdLuxtPuxdLvxNHuxtHvwtHuwNDsvs3qytbv1N/0zdjvv83qvc3qwM/rwdDsv87qv83rusjnuMbmucjmucfltsThsr/btsTfucfkusrnwdDtusbhzNr0xtPsydXuytbvxdHrvcvkvczhtcLSzd78xNPvxNLvwc7svsvqvcvpv8zpusjnssHgvMzowtPywtLvyNfzxdPywtHwwNDvwtLwxtPwxtPvxtPvxtLvxtLvwtDtv8/rusnlwc7ox9TuxtPsvMvov87qwdDswM/svs3qvMrovczot8bmtcTkuMfltsThs8DctsTeuMjivc3pxtXzsr7Vu8jlytfwyNTuy9fwyNTuwc7ov8zlwM/ktsHPzdz4w9LvwtDtwtDtvcvpu8nnu8rovMvprb3cwNDtxNTxytn0xNTxwNDuwtPww9PwwtLwxNPvxtPvyNPwx9PwxtLvwdHtv87qusjmxtPt0N30yNXtu8nmvs3qv87rwdDtv87rvczpvMvou8rotsXlssHhtcPgtMPctsTfucfhvs7oxtXztcHcwtHrydbvydXuydbvx9Ttw9Dpv87nwtHntsLQ0d31xdLvw9HtwtHsv83qusnnusnnvs3ssL/ezN36xNTxwdHuv8/uwtLww9PwwdHvwdLwxNLwxtLvx9Pxx9PwxtPvwtHtv8/qvMvoxdHry9fvydXsu8rlwM7rwc/twc/svszpu8nmusnmusnmusjnt8XlssDgtMPftsPcuMfhvczmxNLwt8Xhztz2zNnxydXwydbvx9Ttw9HqvMzlw9Ln09/2zNfvzNjwxtPuwc/ru8rnucjlvs7stcPgzN78vM7rv8/twtPxw9TwwdLvwtPwxdXxyNTyxdPvx9Pwx9PwxtPwxNLuwM/rvcvox9Ps0970zdnvwM7qwdDtwtDtwtDtv87rvMvou8rnucflt8Xkucfnt8TktMLitcTdtsXeu8rjvMvntMLh1OH6zNjwy9fwydbvxtPtwc/ovMvlvMne1eL4y9ftzdjuyNXtxdLtv83qusnmucnotMLeydv6wdHuxNTxyNfyzdvyydjywtPwxNTwyNXxxtPvx9Tvx9TwxtPwxtPvwtHsvczoxtPsy9nxxNPtv83pwc/swM/twtHuv8/susrnusrmuMfku8nnvcvousnmuMfltsbiuMjhucjgusnjwdDsyNf0w9Drw9HqxdPsxNPrwM/nvczlvMne0d32xtLqztrwztvwztvxztjwyNTsydXuytbvvcnfr77X1+f81N/01OD00d7y0+Dz2uT13OX20+D1yNbxxdLuxtPvx9Twx9TwxtLuxNLuwM/rxtPrydfuwtDru8rnw9Huw9LuwdDtv8/rvMvnuMfltcXjuMflu8rnvszovs7nwM/nv8zlv8vlusnjwtDrucbgzNr4xNHtwdDqxNPsxtTuvMvkt8fhwc7lqLTH1+P61eH12eP02OLz09zy2ODyytXtz9rxzdnwy9r1o7HLxNHq3er92+T04+z63uf10t7wx9Trusrou8vpxNHuxtPwyNTxyNTxx9Twx9XuxdPtyNbuwtDkw9Dnu8rou8noxNLux9bwwdDswM/qxNLrx9TtyNTtxtPsxtPsxtPqxtLqxdHqxtLqxdHpxtTuzNfw0tzz1t7y2eLz1N/y0NrwxNDpws/ow8/l2eX80t/01+Lz1N7y2uL1zNbtzdjv0tzzzNjxvczporLOvcrg1uL4s8PXvMznuMrqrcHjtMfovs/tydbyxdPvwdDtx9TwyNTvyNXvxtPvw9Dqx9Tq0N3vw9LswtDrt8flucnnwtHtwtDsvMrnv8zoxNHqx9Pry9fvz9ryytbvzNbwytXuxdHov8vhs7/b09/51N3y3OT03+b03OT02uL10tvzy9fvusbb1OH61eL42OLz2uHy2uLyydTs1Nzy0dvyyNTttMThLE9hRW6MGUhmMll2rcDb0+D34Ov92OP3x9XvvczqucjmvMrowtDsw9LtwdDswM7pytbuyNTuusnlw9DqydbuvcznscHgssHgvMrlvczkucnkws/svsrkrbvWqbjUgpu5b4qir73c0d331N3y3OPz3uXz3OP02eD0y9bvzdbtwMrgydbs3+r94+n31Nrt197x1Nzwy9XtytXvsL/aBzVMKld4Kll4AzNSCTpWPGJ6boieqr/atMLjxtHxxNDws8HjtMTlucnpssPiucjow9HuusrntcXjs8Lhvs3sz9z10t71zdn0wM7rw9DqtMLZi525Jk9qF0dlL1h4GUpsHk5nrr7ez9z31d7y3eTz3+Xz2+L02uH0zNbvy9Xtx9DnytDg09zv0t/32eT60d730uD40OH8r77aBDlOH0xnLFl4DEppCkVjBytDAiU+EkNgOGN+W3+aiaS/rsHbpbnVkqbDj6PCdZGudo+tjqC5hZiwfpawjp+7iZavfI6lYnqUZn6ZVXGOHENgAi5KAzxdEEdnIlN0LF1/GUpnGDhOr77d0d752eDx3uTy3+Ty2N/z1N30z9nx0NvyvcTXwJaP066u1Lq80ra4z66xw6atBS9ECEFYED9WF0JcG0xpGExnDS5FCD9aAzpXAzRPAzVQBT9bGE1qIFJuHE5rMVp1hJSfjp2lmKKljJSUl6Kjq7K0OVdrfY6YET9bCjxZEkJgG0xpFEFeCDxdDEdkGUtqF0NiAi9NAihErLzW0eD72OX63ej93ur92ub82OP71uH62+b9u8PWyINo5ZuA3ZuF3p2H2JB+w3prFDxQHEphHUdgHEdfGkZcEDpQCCxDE0ZiEEVgDkVfC0ZhD0xqDUtpGlFvJlt4Rm+Gz9LS3d3ZxMTAr7Csx8fC0tTSN193WnKCIlNsFEhmIE5rIlBtG0VhBTZUBzdUAy9LAzBLAzRRAytHwp6e1LOzz7jAzr7JxrzLwMLTu8TZ2ZiA36CL56uX3Z6M0Id3G0JYIUtkIElhIEtiIU5lETxUEj5VHUhgGkdfGkhfJFFqLV12NGN7M2J9LmB9QGmCoquzsre4naOlmaCko6msmaKpKlJrKktjGEplEUViH0xpHElmDjlVBDJOBjVRBTZRBDZSBDhVBDNN0pSA2pqF1peDwoJvpmpdz5J36KmP5q6U5aaN4ZV9q25bG0ZdIUxkJEtjJE1lJE1kKE9oI0xlIEpiIktjH0liHUhgHkdgI0tjKE9pJVBrJ1VsU3GDUm6AWXGDaXuMYHiGUGx8GkRfI0VgDzxXCjtYCTtYBTdUBDVSBzhTCDpUBjtVBTxVBTtWCD1YCSk7tIJz4aWS26OP2Z6KyIl1qXBf66eK46WL7bCU5J6CrXBbG0BUIUxkKE5lKk1mKk5nKU5mKU1mKExkJ0xjJ0xjKU9mKE5nJUxmIEdhIUhiIktkIU1kMVZrKk5kLFBoLlJrK09oK1BnEkBYFkReE0NdCjxZBztXBzpWBjtVCD1WC0FaCUFZCj9ZCT9YDUNdDTNIzJB86quV2KCKz5F7x4Vyom9f3Zh86KeM77WY8K6RxINsHUNYKExhK09jLFBlMFNpL1FpL1FpLlFmLlBmJ0tiJ0xiKEtiLk9oMVJrLlJsLFJsKlJrJk9oJk9oIkxlIEtkI05oI1BsIVBrHk5oEkZgEERfD0NeEEReEEZfEUZfD0VeDkRcDkJZD0FYFkVdEzpRfGBd3qeS5aiOz5F7v39t2JR487CT6ayQ8bCUzpaBJz5MJUpdLk9hL1BiL1FmMVRpMVJqLlBoLFBlKk1jJ0tgJktfJUheJUheKUxhLVFnMVNsMVVvL1JtM1VwK05pK1BpK1NrK1VuIk1mHEtjGUlhF0deFUZeE0dfEkZfEkdgE0hfE0deE0RbF0VcG0dfGkJbDx0xJjZHZ2Rp1JyM2Jd+tXlk1Jd59bOV7rOZ+8Ckf2xmDjZGLk5gMFBjNFJlM1FnM1JoMVJmLU9jKU5iJ0xgJUleJEleJ0pgKUxiKUxhKk5jLFBnMFJqLVBpMFNrKEtkI0pkGURcGkZeFkBZFj9YFkNaG0ZdHEhfHUlgHUlgHklhG0hgGkdfG0dfHEdfHEdfHEhgNERUVFhgX298jIuRo3puk2VU5qmH+b6e06WPIDlDJkhUL1BdMFBhNFNlNlNmNVJmNFNkLlFhK1BgLE9hKExeJkxdJUpcJUpfJ01hKU9jKlBkKk9jJ0tgK09kHUVZFEFWEj9UFUBWFD5WFT9WFD9WFkJYGkZbHEhcHkleHkleH0heIElgHUhfHEheHUddFkRbMk5eo4mDlpKTYG53QkxUYGBg05t4+LKLWFJOFTlHLVBaLFBaMlRfNVNhNVJkNFFkNVFlMVBhL1JiMVRkLlFiLVBgK1BhKU9gJ05eKE1gJktfIUlcIElcIkxeFkRVEj9TFkJWGERZGENXF0JUGERXGUVZG0ZbG0dcHkleIEtfH0tdIU1fIU5fIExeHkleGERYET9TgXl3wJSEXFlceIqOTGBkQE5RrnpfHDI5LEZTMExZLE9bLlNdMlRhMVBfMU1gMk5iNFJjN1VnN1VnM1RlMVNkMVVlNFhoMFRkLVBhLE5hKE9gIElZH0hbFkNWET9SE0FTFkJUGERWGERWGkZYHEhbHUpcHkpdIExfIk9hIU5fI09gJlJjIk5fIE1fHEhaFEJXNExWq3diZFJNXWNqQVBYWktBJDxFKEJOMUdWNEtbMVBeLExZJ0pVJ0hVJEVTH0BPIkNUJUZXJ0dZJ0dYKktbK01eK01fLlBhL1NjLlJiKEtcJEdZG0NUFkFTGEJUG0ZWHUlZHkpbIU1fJFBiJVFjJFFjIU5gIk9gIU5fH0xeIU1fI09hIk5gGkZYED5PCzdHbVNJYEQ6Qj9JHDQ9J0FOLENQMUdVMkhWKkRRJEdTJEpVI0dSIkRRHT9OFThHEjVGEzVGFTdHFThIGjxMH0FSJEdWKUxcJEhZIkZXIENTH0FSH0JTHUVUHUVUGkJRGUNSGkVUGkRVG0ZYGkVXGUVWHEZZHkhbHUlbH0tdHUlbFUBSDTlHBDNFMzk7GjI5ITxJK0JQLENQK0NQKkNQKEVTKklWKUtYK05aLlBcKUxYJ0pYIkVTHD9OGj1NFThJFjhIFjlIGTtLGj1NH0NTHD5PGz5PHD5PH0FSIENUHUBRHUFSG0FRHUNTH0ZVHkdYHUVYHkdaHkdaH0ZZIEZZF0BSDzdJCjA/BCo4ESkxHjhDKUFPKEBNKEBPKEBQKkJRKkJRKkVVK0pZK01ZKk5aLU5dLlBeL1FhLU5fKktcJklYIERRGT1MFjlJGj1LFThHFDhGEzhGGDtKHkBQHkBRH0BSI0VWJkhZJEdYJUhZJEdYIUdXIUdXIkZXI0VWGT1OCy8+CCo5BCUyBh8nGTI4IDlFLENQKUFQKEBQJz9PJDxLITpHGzdDFjZCEjZCETVDEDRCEjVDFTdFFDhFEjdEEDRBDzNBDC89EzdEEDRCDzQ/DjM+EDRAETVDEzVGEzZGFDdIGDpLHD9PHUBRH0JTIEJTIEJTHUBRHUBRFjtLBiw7BCY0BCAqGDA2GTQ9IzxHIjtIIzxJJTxKKD9NKD9MLUNRLkZUJ0ZUJENQHkFNGD1IETZDDDE+Ci88Bys3Bio2CCg0DTA8DDE8DzQ/DjM+FDhEHEBNIERSIUVTIkZWJEdZJkdZJUdYJUhYIkRVHkBRHD9QHUBQETZDBSg1AyQwBx8mGjY6GTU8GDM5GjQ8HjhBHjdBHTU/HDQ+GjQ9HThDHjhFHTxIHEFMHkJPGT1KFDhFDzRACi47CSw3BycyBi04CTA7CS86Ci05DTE9ETRBEzhFFTlGGDxKGTxLGz5NHUJQHEBOGz5NGj1MHEBQFjpIBSkzAyMuAx8pIDk+Gzc9GDQ7HDY/HTdBHjhBHTdAGjQ8FTA3DCkxBiIrBSEqByMvCiYzDCo3Di07DCw5CSY1BBYjAQcSBhghCSk0Cis4EDI/EzVCFDlEEjdCDzQ/DjQ+DzVAEjdCEzhDEjhDGD1KG0BNGkBNCCw5AyYyAyItAx4mIjpBHTlBGjU8GzU+GzU+HTY/HTdAHThBIDpCIDpEJT9IKkJNKkJOJEJMHj9JFzZCDSs1BhonAQgVAAELAAAHAhAbBiAsDSw3EjQ/GTtGHkJNIUZRIkdSI0dSHUJNGz9MHEFNG0FOHENPDjE+BCYyBiYxAiEsBR4lIzxDIj9HGzU+GzU9GDM7GjQ8HTc/HzlBHjhAHjc/GjM9FC43DycwCyMtBiEoBh8nAhsiAhMcAgsVAQcSAQMLAxIdBiErCSQuDi02FDE8EzE/EjM/FThEHD5KHUBMHEBOHUJPH0NREzVDByUzCSc0BiIqBCAoHDg7Hjk9GzY8FzM6FC81FzI2FzI5ECsyCSMqCCIoCSQpCSQpCiUqCSUrByIoBR0lBBUfAgwWAgcTAAMMAxEcCSIsDSgyDSkzESs2FzNAHDxIHz5LGDxIFDlEFj1JHEBOFTJBCiY1Dik3CSQtBiAlBh4jEy4wFzQ2FjE0FjI1FTE1FDAzEi00DikwDSguDikuDCgtCiYrCiYrCCQqByMpBBsjAhEbAQsVAQUQAQIJAQwXCR8qDigzECo0ECk0ECo1Eiw3GTQ/I0VQJkdUI0RPGzhFDig0DSgzCiUtBiAkBR8kBBwhES8wFC8xEy8yFTAzFjI0Ey4yDiktDCcsCiUqCyYrCiUqDCcsCiUqBiEmAxkgAQ0WAQcSAQMKBwcIAwwWBhwmCyUtDikyEiw1FzA6FzE7FC43FS04HjZCITlEDykzDykyCiUsBiAlBiAkBiAmCSAlECssEi4xFDAyEy8xFTEzES0vDCgrDikuDSgtCyYrCyYqCiUqCSMpBR4jBBUcAgwWAQUQAQIGAwwVBhokCyQrDysxESszESs1FC44FjA6GDI7FzA6Eyw2ESs1DCcuByIoCCMoBR8kCSMpDCIoGS8yEy4xFTAyFS8yESwvDiksCycqDCcsCyYrCSQpCiUqCCMoBiInBx8lBBYeAgwVAQQOAgMHAgsRBBcfCCEoDyswEy41FC43FS43FS44FS45FS84FzE5DyoxCCMpCSMoBiEmBB4jCCEoCRwgGi4xECstEy0wDysuDigsECgsDCcqCiYqCiUqCiYqCSUpByInBSAlBBshAxIbAggSAAIIBAQHAwkOBBQcBx8lDikwESwzEy01FS83FjA6FjA5Fi85EiwzCiQqCSQoBiAlBB8kBBwiBhoh';

export default function RocketPhoto({ src, alt }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !img || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Person-only dust: bitmap says which grid cells are the person,
    // colours follow in the same order. Soft round sprite per colour bucket.
    const decode = (b64) => {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    };
    const bitmap = decode(PERSON_BITMAP_B64);
    const colorBytes = decode(PERSON_COLORS_B64);

    const sprites = [];
    for (let r = 0; r < 8; r++) {
      for (let g = 0; g < 8; g++) {
        for (let b = 0; b < 8; b++) {
          const c = document.createElement('canvas');
          c.width = 32;
          c.height = 32;
          const cctx = c.getContext('2d');
          const grad = cctx.createRadialGradient(16, 16, 0, 16, 16, 16);
          const col = `${r * 36},${g * 36},${b * 36}`;
          grad.addColorStop(0, `rgba(${col},1)`);
          grad.addColorStop(0.4, `rgba(${col},0.85)`);
          grad.addColorStop(1, `rgba(${col},0)`);
          cctx.fillStyle = grad;
          cctx.fillRect(0, 0, 32, 32);
          sprites.push(c);
        }
      }
    }
    const spriteFor = (r, g, b) =>
      sprites[((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5)];

    // Random point inside a paper-dart shape (two wing triangles), nose right.
    const planePoint = () => {
      const nose = [1, 0.42];
      const topTail = [0.02, 0.02];
      const fold = [0.42, 0.6];
      const botTail = [0.16, 0.98];
      const tri = Math.random() < 0.55 ? [nose, topTail, fold] : [nose, fold, botTail];
      let r1 = Math.random();
      let r2 = Math.random();
      if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
      return [
        tri[0][0] + r1 * (tri[1][0] - tri[0][0]) + r2 * (tri[2][0] - tri[0][0]),
        tri[0][1] + r1 * (tri[1][1] - tri[0][1]) + r2 * (tri[2][1] - tri[0][1]),
      ];
    };

    const particles = [];
    let colorIdx = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const idx = row * COLS + col;
        if (!(bitmap[idx >> 3] & (1 << (idx & 7)))) continue;
        const i = colorIdx * 3;
        colorIdx++;
        const u = (col + 0.5) / COLS;
        const v = (row + 0.5) / ROWS;
        particles.push({
          u,
          v,
          sprite: spriteFor(colorBytes[i], colorBytes[i + 1], colorBytes[i + 2]),
          scatterX: (Math.random() - 0.5) * 130 + (u - 0.5) * 60,
          scatterY: -20 - Math.random() * 140 + (v - 0.5) * 45,
          target: planePoint(),
          ringAngle: Math.random() * Math.PI * 2,
          ringRadius: 0.94 + Math.random() * 0.13,
          phase: Math.random() * Math.PI * 2,
          // Crumble starts at the legs and moves up the body.
          delay: (1 - v) * 0.38 + Math.random() * 0.05,
        });
      }
    }

    let raf = 0;
    let smoothY = window.scrollY;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const easeOut = (x) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const lerp = (a, b, t) => a + (b - a) * t;

    // The rocket's path down the page: a gentle S-curve across the screen.
    const pathAt = (t, vw, vh) => [
      vw * (0.5 + 0.3 * Math.sin(t * Math.PI * 2.6 + 0.41)),
      vh * (0.6 + 0.07 * Math.sin(t * Math.PI * 5.2)),
    ];

    const draw = (time) => {
      raf = requestAnimationFrame(draw);
      smoothY += (window.scrollY - smoothY) * (0.2 + Math.min(0.35, Math.abs(window.scrollY - smoothY) / 3000));
      if (Math.abs(window.scrollY - smoothY) < 0.05) smoothY = window.scrollY;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const pinDist = vw >= 1024 ? vh * 1.2 : 700;
      const formP = reduced ? 0 : clamp01(smoothY / pinDist);
      const travelRange = Math.max(1, docH - vh - pinDist);
      const travelP = reduced ? 0 : clamp01((smoothY - pinDist) / travelRange);
      const endAlpha = 1 - clamp01((travelP - 0.96) / 0.04);

      if (reduced) {
        img.style.opacity = String(1 - clamp01(window.scrollY / 450));
      }

      if (formP <= 0.001 || endAlpha <= 0.01) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        if (!reduced && formP <= 0.001) {
          img.style.opacity = '1';
          img.style.webkitMaskImage = '';
          img.style.maskImage = '';
        }
        return;
      }
      canvas.style.display = 'block';

      // Ring stage: dust forms a thin rotating ring around Projects.
      const projects = document.getElementById('projects');
      let ringAmt = 0;
      if (projects) {
        const ringScroll = projects.offsetTop - vh * 0.3;
        ringAmt = easeInOut(clamp01(1 - Math.abs(smoothY - ringScroll) / (vh * 0.95)));
      }
      const ringCX = vw / 2;
      const ringCY = vh * 0.52;
      const ringR = Math.min(vw, vh) * 0.27;
      const ringSpin = time * 0.000045 + travelP * 2.2;

      // Photo box + object-cover mapping, so dust starts where the person is.
      const rect = wrap.getBoundingClientRect();
      const natW = img.naturalWidth || 864;
      const natH = img.naturalHeight || 1152;
      const scale = Math.max(rect.width / natW, rect.height / natH);
      const dispW = natW * scale;
      const dispH = natH * scale;
      const offX = rect.left + (rect.width - dispW) / 2;
      const offY = rect.top; // object-top
      const homeSpacing = dispW / COLS;

      // The photo itself crumbles from the legs upward: a mask erodes the
      // solid photo from the bottom, in sync with the dust starting there.
      if (!reduced) {
        const frontV = 1 - clamp01(formP / 0.38);
        const frontBox = clamp01((frontV * dispH) / rect.height);
        if (frontBox >= 0.999) {
          img.style.opacity = '1';
          img.style.webkitMaskImage = '';
          img.style.maskImage = '';
        } else if (frontBox <= 0.001) {
          img.style.opacity = '0';
        } else {
          img.style.opacity = '1';
          const mask = `linear-gradient(to bottom, black ${Math.max(0, frontBox * 100 - 4)}%, transparent ${frontBox * 100 + 5}%)`;
          img.style.webkitMaskImage = mask;
          img.style.maskImage = mask;
        }
      }

      // Rocket centre and heading.
      const start = pathAt(0, vw, vh);
      let centerX;
      let centerY;
      let heading;
      if (travelP > 0) {
        const pos = pathAt(travelP, vw, vh);
        const ahead = pathAt(Math.min(1, travelP + 0.004), vw, vh);
        const behind = pathAt(Math.max(0, travelP - 0.004), vw, vh);
        centerX = pos[0];
        centerY = pos[1];
        const journeyHeading = Math.atan2(0.5 + Math.abs(ahead[1] - behind[1]) / vw, (ahead[0] - behind[0]) / vw);
        heading = lerp(0.66, journeyHeading, clamp01(travelP * 6));
      } else {
        const t = easeInOut(formP);
        centerX = lerp(rect.left + rect.width / 2, start[0], t);
        centerY = lerp(rect.top + rect.height * 0.5, start[1], t);
        heading = 0.66;
      }
      const rocketScale = (0.75 + 0.25 * formP) * (1 - 0.3 * clamp01((travelP - 0.96) / 0.04));
      const rocketW = Math.min(vw * 0.34, 380) * rocketScale;
      const rocketH = rocketW * 0.78;
      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      for (const pt of particles) {
        const local = clamp01((formP - pt.delay) / (1 - pt.delay));
        const s = easeOut(clamp01((local - 0.05) / 0.4));
        const f = easeInOut(clamp01((local - 0.55) / 0.4));
        const dust = s * (1 - f);
        const flow = dust + ringAmt * (1 - ringAmt) * 2.2;

        const homeX = offX + pt.u * dispW;
        const homeY = offY + pt.v * dispH;
        const flowX = Math.sin(homeY * 0.008 + time * 0.0011 + pt.phase) * 22 * flow
          + Math.sin(time * 0.0018 + pt.phase) * (5 * dust + 1.1 * f);
        const flowY = Math.cos(homeX * 0.008 + time * 0.0009 + pt.phase) * 18 * flow
          + Math.cos(time * 0.0015 + pt.phase * 1.7) * (5 * dust + 1.1 * f);
        const scatX = homeX + pt.scatterX * s + flowX;
        const scatY = homeY + pt.scatterY * s + flowY;

        const dx = (pt.target[0] - 0.5) * rocketW;
        const dy = (pt.target[1] - 0.5) * rocketH;
        let targX = centerX + dx * cosH - dy * sinH;
        let targY = centerY + dx * sinH + dy * cosH;

        if (ringAmt > 0.001) {
          const a = pt.ringAngle + ringSpin;
          const rr = ringR * pt.ringRadius;
          targX = lerp(targX, ringCX + Math.cos(a) * rr, ringAmt);
          targY = lerp(targY, ringCY + Math.sin(a) * rr * 0.92, ringAmt);
        }

        const x = lerp(scatX, targX, f);
        const y = lerp(scatY, targY, f);
        const size = lerp(lerp(homeSpacing * 1.3, 4.6, s), 4.4, f);
        const flicker = 0.78 + 0.22 * Math.sin(time * 0.004 + pt.phase);
        const fadeIn = clamp01(local / 0.1);
        ctx.globalAlpha = endAlpha * fadeIn * 0.95 * (1 - 0.15 * dust)
          * (1 - ringAmt * 0.3)
          * lerp(1, flicker, Math.max(dust, ringAmt * 0.7));
        ctx.drawImage(pt.sprite, x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-30 pointer-events-none"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
