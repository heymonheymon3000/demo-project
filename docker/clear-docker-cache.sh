# Stop all running containers
docker kill $(docker ps -aq) && docker rm $(docker ps -aq)

# Removes all images
docker rmi $(docker images -q)

# Removes build cache
docker builder prune --all -f