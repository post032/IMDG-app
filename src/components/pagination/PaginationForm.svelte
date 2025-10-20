<script lang="ts">
	let { onLoadPage, name } = $props();
</script>

<form onsubmit={onLoadPage}>
	<button class="btn w-full">{name}</button>
</form>
