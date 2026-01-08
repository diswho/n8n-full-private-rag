# Resource

[https://github.com/n8n-io/self-hosted-ai-starter-kit/tree/main](https://github.com/n8n-io/self-hosted-ai-starter-kit/tree/main)

# Docker
Remove all containers
```
docker compose down
```
```
docker compose --profile cpu down
```

Pull latest images
```
docker compose pull
```

Run with CPU
```
docker compose --profile cpu up -d
```

/data/shared/rag-files/pending