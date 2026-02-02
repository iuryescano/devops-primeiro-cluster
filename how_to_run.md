### Feito por Iury Escano Cordeiro - 27/01/2026

## 1. Remova o cluster antigo (se existir)

```sh
kind delete cluster --name kind-terceiro-cluster-rocketseat
```

## 2. Crie o cluster novamente

```sh
kind create cluster --name kind-terceiro-cluster-rocketseat --config kind.yaml
```

### Usando um namespace customizado

Crie o namespace antes:

```sh
kubectl create namespace kind-kind-terceiro-cluster-rocketseat
```

## 3. Reaplique suas imagens e manifests

```sh
kind load docker-image iurycordeiro/app-ts:v7 --name kind-quinto-cluster-rocketseat


kubectl apply -f app-ts/k8s/configmap.yaml -n kind-kind-quinto-cluster-rocketseat
kubectl apply -f app-ts/k8s/secret.yaml -n kind-kind-quinto-cluster-rocketseat
kubectl apply -f app-ts/k8s/deployment.yaml -n kind-kind-quinto-cluster-rocketseat
kubectl apply -f app-ts/k8s/service.yaml -n kind-kind-quinto-cluster-rocketseat
```

## 4. Dar push no docker de uma imagem nova

```sh
docker push iurycordeiro/app-ts:v7 --name kind-quarto-cluster-rocketseat
```