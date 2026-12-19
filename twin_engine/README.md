# Digital Twin Engine Folder

Contains all the code and the modules related to Digital Twin Engine.

## Docker Container Running Command (for ME)

```bash
docker exec -it digital_twin_backend psql -U postgres # The `-it` option in docker run is a combination of `-i` (interactive) and `-t` (pseudo-TTY), enabling you to run containers with an interactive terminal session. `-U` option provide a username to the docker container with.

docker ps -a # Display list of containers in docker.

docker stop digital_twin_backend # Stops the container from running

docker rm digital_twin_backend # Remove the container listing from the list.
``` 

We'll use different hostnames depending on where Python runs.

Where the application runs	Host	                Port
Windows / VS Code	        localhost	            5431
Docker container	        digital_twin_backend	5432

Don't mix these two configurations.