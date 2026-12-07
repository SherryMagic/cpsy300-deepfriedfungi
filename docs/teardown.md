"bash
RG=rg-cpsy300-project-deepfried
APP=fn-recipes-deepfried-2026
CA=ca-recipes-deepfried
LANGRES=lang-recipes-deepfried-2026

LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC

az group delete -n $RG --yes

az group list -o table
az cognitiveservices account list-deleted -o table
"
<!-- removes the resourse group and all of its content, starting with the language then the resource group. -->